import { debounce } from '@mui/material'
import { makeAutoObservable, runInAction } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import PaginationModel from 'models/Pagination'
import { showErrorsToasts } from 'shared/consts'
import {
  Schedule,
  Semester,
  Teacher,
  CreateSemesterDTO,
  UpdateSemesterDTO,
  Student,
  KnowledgeLevel,
  ScheduleBase,
  PatternGroup,
  UpdateStudentDTO
} from 'shared/types'
import dayjs from 'dayjs'

class ScheduleModel {
  semesters: Semester[] = []

  all_schedule: Schedule[] = []
  students: Student[] = []
  studentsForUpLevel: Student[] = []
  teachers: Teacher[] = []
  selectSchedule: number[] = []
  patternGroup: PatternGroup[] = []
  knowledgeLevels: KnowledgeLevel[] = []
  studentsCount: number = 0

  isDragging: boolean = false
  lastSelectedId: number | null = null

  loading: LoadingModel
  pagination: PaginationModel

  constructor() {
    makeAutoObservable(this)

    this.loading = new LoadingModel()
    this.pagination = new PaginationModel()
  }

  debounceGet = debounce(this.get, 500)

  toggleSelect(id: number) {
    if (this.selectSchedule.includes(id)) {
      this.selectSchedule = this.selectSchedule.filter((item) => item !== id)
    } else {
      this.selectSchedule.push(id)
    }
    this.updateStudentsCount()
  }

  updateStudentsCount() {
    this.studentsCount = this.semesters
      .filter((semester) => this.selectSchedule.includes(semester.id))
      .reduce((sum, semester) => sum + (semester.student_count || 0), 0)
  }

  startDragging(id: number) {
    this.isDragging = true
    this.lastSelectedId = id
    this.toggleSelect(id)
  }

  stopDragging() {
    this.isDragging = false
    this.lastSelectedId = null
  }

  handleDragOver(id: number) {
    if (this.isDragging && this.lastSelectedId !== id) {
      this.lastSelectedId = id
      this.toggleSelect(id)
    }
  }

  get totalStudents() {
    return this.semesters.reduce((sum, semester) => {
      return sum + (semester.student_count || 0)
    }, 0)
  }

  get totalMaxStudents() {
    return this.semesters.reduce((sum, semester) => {
      return sum + (semester.max_count || 0)
    }, 0)
  }

  filterStudentsBySemesterId(id: number) {
    this.studentsForUpLevel = this.students.filter((student) =>
      student.semesters.some((semester) => semester.id === id)
    )
  }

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

  async update(id: number, semester: UpdateSemesterDTO, schedule?: ScheduleBase) {
    try {
      this.loading.begin()

      // Если передан объект расписания, обновляем расписание
      if (schedule) {
        const currentSemester = this.semesters.find((s) => s.id === id)
        if (currentSemester?.schedule?.id) {
          // Обновляем существующее расписание
          await API.schedule.update(currentSemester.schedule.id, schedule)
        }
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

      // this.isShowEditForm = false

      // toast.success('Семестр успешно изменён!')
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }
  async upGrade(id: number) {
    try {
      this.loading.begin()

      const semester = this.semesters.find((s) => s.id === id)
      if (!semester) {
        toast.error('Семестр не найден')
        return
      }

      this.filterStudentsBySemesterId(id)
      console.log(this.studentsForUpLevel)

      const currentLevelId = semester.level_knowledge?.id || 0
      const currentLevelIndex = this.knowledgeLevels.findIndex(
        (level) => level.id === currentLevelId
      )

      const nextLevelIndex =
        currentLevelIndex < this.knowledgeLevels.length - 1
          ? currentLevelIndex + 1
          : currentLevelIndex

      const nextLevelIndexAfterUpgrade =
        currentLevelIndex < this.knowledgeLevels.length - 1
          ? currentLevelIndex + 2
          : currentLevelIndex

      const nextLevelAfterUpgrade = this.knowledgeLevels[nextLevelIndexAfterUpgrade]

      if (!semester.next_level_knoweledge || semester.next_level_knoweledge.id === null) {
        const archivedSemester: UpdateSemesterDTO = {
          name: semester.name,
          date_start: semester.date_start,
          date_to: semester.date_to,
          term_payment: semester.term_payment,
          level_knowledge: semester.level_knowledge.id,
          office: semester.office?.id || null,
          group_name: semester.group_name,
          link: semester.link,
          max_count: semester.max_count,
          price: semester.price,
          is_active: false,
          is_adult: semester.is_adult,
          lecture1: semester.lecture1?.id || null,
          lecture2: semester.lecture2?.id || null,
          schedule: semester.schedule?.id || null,
          next_level_knoweledge: null
        }

        console.log(archivedSemester, 'archivedSemester')

        await this.update(id, archivedSemester)
        // toast.success('Семестр успешно отправлен в архив')
        return
      }
      const nextLevel = this.knowledgeLevels[nextLevelIndex]
      if (!nextLevel) {
        toast.error('Невозможно повысить уровень')
        return
      }
      semester.next_level_knoweledge.id && (await this.upLevel(Number(nextLevel.id)))

      const updatedSemester: UpdateSemesterDTO = {
        name: semester.name,
        date_start: semester.date_start,
        date_to: semester.date_to,
        term_payment: semester.term_payment,
        level_knowledge: semester.level_knowledge.id,
        office: semester.office?.id || null,
        group_name: semester.group_name,
        link: semester.link,
        max_count: semester.max_count,
        price: semester.price,
        is_active: false,
        is_adult: semester.is_adult,
        lecture1: semester.lecture1?.id || null,
        lecture2: semester.lecture2?.id || null,
        schedule: semester.schedule?.id || null,
        next_level_knoweledge: semester.next_level_knoweledge.id
      }

      await this.update(id, updatedSemester)

      const createdSemester: CreateSemesterDTO = {
        name: semester.name,
        date_start: semester.date_start,
        date_to: semester.date_to,
        term_payment: semester.term_payment,
        level_knowledge: nextLevel.id,
        office: semester.office?.id,
        group_name: semester.group_name,
        link: semester.link,
        max_count: semester.max_count,
        price: semester.price,
        is_active: true,
        is_adult: semester.is_adult,
        lecture1: semester.lecture1?.id || null,
        lecture2: semester.lecture2?.id || null,
        schedule: semester.schedule?.id || null,
        next_level_knoweledge: nextLevelAfterUpgrade.id
      }

      semester.next_level_knoweledge.id && (await this.create(createdSemester, semester.schedule))
      await this.get({ is_active: 'true' })
      this.selectSchedule = []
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
        dataSchedule,
        dataTeachers,
        dataStudents,
        dataKnowledgeLevels,
        dataPatternGroup
      ] = await Promise.all([
        API.semester.list({ is_active: 'true' }),
        API.schedule.list(),
        API.teacher.list(),
        API.student.list(),
        API.knowledgeLevel.list(),
        API.patternGroup.get()
      ])

      runInAction(() => {
        this.semesters = semestersData.results
        this.all_schedule = dataSchedule.results
        this.teachers = dataTeachers.results
        this.students = dataStudents.results
        this.knowledgeLevels = dataKnowledgeLevels
        this.patternGroup = dataPatternGroup.results
        this.pagination.totalCount = semestersData.count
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
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async updateSemester(id: number, semester: UpdateSemesterDTO) {
    try {
      this.loading.begin()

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
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  clear() {
    this.semesters = []
    this.all_schedule = []
    this.teachers = []
    this.selectSchedule = []
    this.studentsCount = 0
  }
}

const model = new ScheduleModel()

export default model
