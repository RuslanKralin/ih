import { makeAutoObservable, runInAction } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import LoadingModel from 'models/Loading'

import { KnowledgeLevel, Office, Schedule, Semester, Teacher, UpdateTeacherDTO } from 'shared/types'
import { showErrorsToasts } from 'shared/consts'

class TeacherModel {
  id: number = 0
  name_ru: string = ''
  surname_ru: string = ''
  middle_ru: string = ''

  name_en: string = ''
  surname_en: string = ''
  middle_en: string = ''

  is_active: boolean = false
  is_native: boolean = false
  can_children: boolean = false
  can_test: boolean = false
  can_ielts: boolean = false

  email: string = ''
  notice: string = ''
  phone: string = ''
  skype: string = ''

  level: KnowledgeLevel | null = null
  want_offices: Office[] = []
  want_schedule: Schedule | null = null
  knowledge_level: KnowledgeLevel[] = []
  offices: Office[] = []
  schedule: Schedule[] = []
  semesters: Semester[] = []
  all_semestrs: Semester[] = []

  loading: LoadingModel

  isEdit: boolean = true
  activeTabIndex: number = 0

  constructor() {
    makeAutoObservable(this)

    this.loading = new LoadingModel()
  }

  async get(id: number) {
    try {
      this.loading.begin()

      const [dataStudent, dataKnowledgeLevel, dataOffices, dataSchedule, dataSemesters] =
        await Promise.all([
          API.teacher.get(id),
          API.knowledgeLevel.list(),
          API.office.list(),
          API.schedule.list(),
          API.semester.list()
        ])

      runInAction(() => {
        this.fromJSON(dataStudent)
        this.knowledge_level = dataKnowledgeLevel
        this.offices = dataOffices.results
        this.schedule = dataSchedule.results
        this.all_semestrs = dataSemesters.results
      })
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.reset()
    }
  }

  async update(id: number, teacher: UpdateTeacherDTO) {
    try {
      this.loading.begin()

      await API.teacher.update(id, teacher)

      toast.success('Преподаватель успешно изменён!')

      await this.get(id)
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }
  async addTeacher(semesterId: number) {
    try {
      this.loading.begin()

      // toast.success('Студент успешно добавлен в семестр!')
      await this.get(this.id)
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async deleteStudent(semesterId: number) {
    // Жду Антона
    console.log(semesterId)
    try {
      this.loading.begin()

      // await API.group.remove(semesterId)

      // toast.success('Студент успешно удалён из семестра!')
      await this.get(this.id)
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  isTeacherInSemester(semesterId: number): boolean {
    return this.semesters.some((semester) => semester.id === semesterId)
  }

  howToSortMaxCount(isSort: boolean) {
    isSort
      ? (this.all_semestrs = this.all_semestrs.sort((a, b) => a.max_count - b.max_count))
      : (this.all_semestrs = this.all_semestrs.sort((a, b) => b.max_count - a.max_count))
  }

  fromJSON(data: Teacher) {
    this.id = data.id
    this.name_ru = data.name_ru
    this.surname_ru = data.surname_ru
    this.middle_ru = data.middle_ru
    this.name_en = data.name_en
    this.surname_en = data.surname_en
    this.middle_en = data.middle_en
    this.email = data.email
    this.skype = data.skype
    this.is_active = data.is_active
    this.is_native = data.is_native
    this.can_children = data.can_children
    this.can_test = data.can_test
    this.can_ielts = data.can_ielts
    this.notice = data.notice

    this.semesters = data.semesters
    this.phone = data.phone
    this.level = data.level
  }
}

const model = new TeacherModel()

export default model
