import { makeAutoObservable, runInAction } from 'mobx'
import { toast } from 'react-toastify'
import { debounce } from '@mui/material'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import {
  CreateSemesterDTO,
  KnowledgeLevel,
  Office,
  PatternGroup,
  PatternSchedule,
  PatternSemester,
  Schedule,
  ScheduleBase,
  Semester,
  Student,
  Teacher,
  UpdateSemesterDTO,
  UpdateStudentDTO
} from 'shared/types'
import { showErrorsToasts } from 'shared/consts'
import dayjs from 'dayjs'

class SemestersModel {
  semesters: Semester[] = []
  offices: Office[] = []
  all_schedule: Schedule[] = []
  teachers: Teacher[] = []
  knowledgeLevels: KnowledgeLevel[] = []
  semester?: Semester
  patternSemester: PatternSemester[] = []
  patternScheduleData: PatternSchedule[] = []
  patternGroup: PatternGroup[] = []
  students: Student[] = []
  studentsForUpLevel: Student[] = []
  nextLevelForStudent: number = 0
  previousLevelId: number | null = null
  isActiveForUrl: string = 'true'

  loading: LoadingModel

  id: number = 0

  isShowEditForm: boolean = false
  isShowCreateForm: boolean = false

  sampleSemester?: PatternSemester
  sampleGroup?: PatternGroup

  constructor() {
    makeAutoObservable(this)

    this.loading = new LoadingModel()
  }

  toggleEditForm() {
    this.isShowEditForm = !this.isShowEditForm
  }

  toggleCreateForm() {
    this.isShowCreateForm = !this.isShowCreateForm
  }

  async getSampleSemester(id: number) {
    this.sampleSemester = this.patternSemester.find((semester) => semester.id === id)

    return this.sampleSemester
  }

  async getSampleGroup(id: number) {
    this.sampleGroup = this.patternGroup.find((group) => group.id === id)

    return this.sampleGroup
  }

  // filterStudentsBySemesterId(id: number) {
  //   this.studentsForUpLevel = this.students.filter((student) =>
  //     student.semesters.some((semester) => semester.id === id)
  //   )
  // }

  debounceGet = debounce(this.get, 500)

  async upLevel(newLevelId: string | number) {
    try {
      this.loading.begin()

      await Promise.all(
        this.studentsForUpLevel.map(async (student) => {
          const updatedStudent: UpdateStudentDTO = {
            name_ru: student.name_ru,
            surname_ru: student.surname_ru,
            middle_ru: student.middle_ru,
            name_en: student.name_en,
            surname_en: student.surname_en,
            middle_en: student.middle_en,
            birth: student.birth,
            is_active: student.is_active,
            is_adult: student.is_adult,
            work: student.work,
            email: student.email,
            skype: student.skype,
            notice: student.notice,
            phone: student.phone,
            address: student.address,
            level: Number(newLevelId)
          }

          await API.student.update(student.id, updatedStudent)
        })
      )

      const updatedStudentData = await API.student.list()
      runInAction(() => {
        this.students = updatedStudentData.results
      })

      // toast.success('Уровень знаний студентов успешно обновлен!')
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async get(searchParams: { [key: string]: string }) {
    try {
      this.loading.begin()

      const [
        semestersData,
        dataOffices,
        dataPatternSchedule,
        dataTeachers,
        dataKnowledgeLevel,
        dataPatternSemesters,
        dataStudents,
        dataPatternGroup
      ] = await Promise.all([
        API.semester.list(searchParams),
        API.office.list(),
        API.patternSchedule.list(),
        API.teacher.list(),
        API.knowledgeLevel.list(),
        API.patternSemester.list(),
        API.student.list(),
        API.patternGroup.get()
      ])

      runInAction(() => {
        this.semesters = semestersData.results
        this.offices = dataOffices.results
        this.patternScheduleData = dataPatternSchedule.results
        this.teachers = dataTeachers.results
        this.knowledgeLevels = dataKnowledgeLevel
        this.patternSemester = dataPatternSemesters.results
        this.students = dataStudents.results
        this.patternGroup = dataPatternGroup.results
      })
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.reset()
    }
  }

  async create(semester: CreateSemesterDTO, schedule: ScheduleBase) {
    try {
      this.loading.begin()

      let group_name = ''

      if (semester.group_name) {
        // Преобразуем ID группы в число
        const groupId = Number(semester.group_name)

        // Ищем группу по числовому ID
        const foundGroup = this.patternGroup.find((group) => group.id === groupId)

        // Используем название найденной группы или пустую строку
        group_name = foundGroup?.name || ''
      }

      const response = await API.schedule.create(schedule)

      const scheduleId = response.id

      await API.semester.create({ ...semester, schedule: scheduleId, group_name })

      await this.get({ is_active: 'true' })

      this.toggleCreateForm()

      // toast.success('Семестр успешно создан!')
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  // async upGrade(id: number) {
  //   try {
  //     this.loading.begin()

  //     const semester = this.semesters.find((s) => s.id === id)
  //     if (!semester) {
  //       toast.error('Семестр не найден')
  //       return
  //     }

  //     this.filterStudentsBySemesterId(id)

  //     const currentLevelId = semester.level_knowledge?.id || 0
  //     const currentLevelIndex = this.knowledgeLevels.findIndex(
  //       (level) => level.id === currentLevelId
  //     )

  //     const nextLevelIndex =
  //       currentLevelIndex < this.knowledgeLevels.length - 1
  //         ? currentLevelIndex + 1
  //         : currentLevelIndex

  //     const nextLevelIndexAfterUpgrade =
  //       currentLevelIndex < this.knowledgeLevels.length - 1
  //         ? currentLevelIndex + 2
  //         : currentLevelIndex

  //     const nextLevelAfterUpgrade = this.knowledgeLevels[nextLevelIndexAfterUpgrade]

  //     if (!semester.next_level_knoweledge || semester.next_level_knoweledge.id === null) {
  //       const archivedSemester: UpdateSemesterDTO = {
  //         name: semester.name,
  //         date_start: semester.date_start,
  //         date_to: semester.date_to,
  //         term_payment: semester.term_payment,
  //         level_knowledge: semester.level_knowledge.id,
  //         office: semester.office?.id || null,
  //         group_name: semester.group_name,
  //         link: semester.link,
  //         max_count: semester.max_count,
  //         price: semester.price,
  //         is_active: false,
  //         is_adult: semester.is_adult,
  //         lecture1: semester.lecture1?.id || null,
  //         lecture2: semester.lecture2?.id || null,
  //         schedule: semester.schedule?.id || null,
  //         next_level_knoweledge: null
  //       }

  //       console.log(archivedSemester, 'archivedSemester')

  //       await this.update(id, archivedSemester)
  //       // toast.success('Семестр успешно отправлен в архив')
  //       return
  //     }
  //     const nextLevel = this.knowledgeLevels[nextLevelIndex]
  //     if (!nextLevel) {
  //       toast.error('Невозможно повысить уровень')
  //       return
  //     }
  //     semester.next_level_knoweledge.id && (await this.upLevel(Number(nextLevel.id)))

  //     const updatedSemester: UpdateSemesterDTO = {
  //       name: semester.name,
  //       date_start: semester.date_start,
  //       date_to: semester.date_to,
  //       term_payment: semester.term_payment,
  //       level_knowledge: semester.level_knowledge.id,
  //       office: semester.office?.id || null,
  //       group_name: semester.group_name,
  //       link: semester.link,
  //       max_count: semester.max_count,
  //       price: semester.price,
  //       is_active: false,
  //       is_adult: semester.is_adult,
  //       lecture1: semester.lecture1?.id || null,
  //       lecture2: semester.lecture2?.id || null,
  //       schedule: semester.schedule?.id || null,
  //       next_level_knoweledge: semester.next_level_knoweledge.id
  //     }

  //     await this.update(id, updatedSemester)
  //     this.isShowEditForm = false
  //     const createdSemester: CreateSemesterDTO = {
  //       name: semester.name,
  //       date_start: semester.date_start,
  //       date_to: semester.date_to,
  //       term_payment: semester.term_payment,
  //       level_knowledge: nextLevel.id,
  //       office: semester.office?.id,
  //       group_name: semester.group_name,
  //       link: semester.link,
  //       max_count: semester.max_count,
  //       price: semester.price,
  //       is_active: true,
  //       is_adult: semester.is_adult,
  //       lecture1: semester.lecture1?.id || null,
  //       lecture2: semester.lecture2?.id || null,
  //       schedule: semester.schedule?.id || null,
  //       next_level_knoweledge: nextLevelAfterUpgrade.id
  //     }

  //     semester.next_level_knoweledge.id && (await this.create(createdSemester, semester.schedule))
  //     this.toggleCreateForm()
  //     this.isShowEditForm = false

  //     // toast.success('Уровень знаний семестра успешно повышен!')
  //   } catch (err: any) {
  //     showErrorsToasts(err)
  //   } finally {
  //     this.loading.end()
  //   }
  // }

  async update(id: number, semester: UpdateSemesterDTO, schedule?: ScheduleBase) {
    try {
      this.loading.begin()

      // Если передан объект расписания, обновляем расписание
      if (schedule && this.semester?.schedule?.id) {
        // Обновляем существующее расписание
        await API.schedule.update(this.semester.schedule.id, schedule)
      }

      let group_name = ''

      if (semester.group_name) {
        const groupId = Number(semester.group_name)

        const foundGroup = this.patternGroup.find((group) => group.id === groupId)

        group_name = foundGroup?.name || ''
      }

      semester.date_to = dayjs(semester.date_to).unix() * 1000

      semester.date_start = dayjs(semester.date_start).unix() * 1000

      semester.term_payment = dayjs(semester.term_payment).unix() * 1000

      // Применяем название группы вместо ID
      await API.semester.edit({ ...semester, group_name }, id)
      await this.get({ is_active: 'true' })

      this.isShowEditForm = false

      // toast.success('Семестр успешно изменён!')
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async remove(id: number, is_active: boolean) {
    try {
      this.loading.begin()

      await API.semester.remove(id)
      this.isActiveForUrl = String(is_active)

      await this.get({ is_active: 'false' })
      // toast.success('Семестр успешно удалён!')
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }
  clear() {
    this.semesters = []
    this.offices = []
    this.all_schedule = []
    this.patternScheduleData = []
    this.teachers = []
    this.knowledgeLevels = []
    this.semester = undefined
    this.patternSemester = []
    this.students = []
    this.studentsForUpLevel = []
    this.sampleSemester = undefined
    this.nextLevelForStudent = 0
    this.id = 0
    this.isShowEditForm = false
    this.isShowCreateForm = false

    this.loading.reset()
  }
}

const model = new SemestersModel()

export default model
