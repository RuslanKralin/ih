import { makeAutoObservable, runInAction } from 'mobx'
import { toast } from 'react-toastify'
import { debounce } from '@mui/material'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import PaginationModel from 'models/Pagination'
import {
  PaymentDate,
  KnowledgeLevel,
  Office,
  Semester,
  Student,
  CreatePaymentDTO
} from 'shared/types'
import { showErrorsToasts } from 'shared/consts'

class StudentsModel {
  isAddNote: boolean = false
  isActiveTeacher: boolean = true
  active_students: Student[] = []
  selectStudents: number[] = []

  isDragging: boolean = false
  lastSelectedId: number | null = null

  offices: Office[] = []
  semesters: Semester[] = []
  knowledge_level: KnowledgeLevel[] = []

  pagination: PaginationModel
  loading: LoadingModel

  constructor() {
    makeAutoObservable(this)

    this.pagination = new PaginationModel()
    this.loading = new LoadingModel()
  }

  toggleShowAddNote() {
    this.isAddNote = !this.isAddNote
  }

  toggleActiveTeacher() {
    this.isActiveTeacher = !this.isActiveTeacher
    this.get({})
  }

  debounceGet = debounce(this.get, 500)

  toggleSelect(id: number) {
    if (this.selectStudents.includes(id)) {
      this.selectStudents = this.selectStudents.filter((item) => item !== id)
    } else {
      this.selectStudents.push(id)
    }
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

  async get(searchParams: { [key: string]: string }) {
    try {
      this.loading.begin()

      const [dataStudents, dataKnowledgeLevel, dataOffices, dataSemester] = await Promise.all([
        API.student.list(searchParams),
        API.knowledgeLevel.list(),
        API.office.list(),
        API.semester.list()
      ])

      runInAction(() => {
        this.active_students = dataStudents.results
        this.pagination.totalCount = dataStudents.count
        this.knowledge_level = dataKnowledgeLevel
        this.offices = dataOffices.results
        this.semesters = dataSemester.results
      })
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async addStudentsToSemester(semester: number) {
    try {
      this.loading.begin()

      await Promise.all(
        this.selectStudents.map((id) => API.group.addStudent({ semester, student: id }))
      )

      this.selectStudents = []

      // toast.success('Студенты успешно добавлены!')

      await this.get({})
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async remove(id: number) {
    try {
      this.loading.begin()

      await API.student.remove(id)

      // toast.success('Студент успешно удален!')

      await this.get({})
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async removeStudents() {
    try {
      this.loading.begin()

      await Promise.all(this.selectStudents.map((id) => API.student.remove(id)))

      this.selectStudents = []

      // toast.success('Студенты успешно удалены!')

      await this.get({})
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  howToSortStudentsBySurname(isSort: boolean) {
    runInAction(() => {
      this.active_students = this.active_students?.sort((a, b) => {
        return isSort
          ? a.surname_ru.localeCompare(b.surname_ru)
          : b.surname_ru.localeCompare(a.surname_ru)
      })
    })
  }

  howToSortStudentsByAge(isSort: boolean) {
    runInAction(() => {
      this.active_students = this.active_students?.sort((a, b) => {
        const birthDateA = new Date(a.birth * 1000)
        const birthDateB = new Date(b.birth * 1000)

        // Сортировка по дате рождения (по возрастанию - от старших к младшим, по убыванию - от младших к старшим)
        return isSort
          ? birthDateA.getTime() - birthDateB.getTime()
          : birthDateB.getTime() - birthDateA.getTime()
      })
    })
  }

  async createPayment(payment: CreatePaymentDTO) {
    try {
      this.loading.begin()

      await API.payment.create(payment)
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async sendNotificationAboutPayment(payment: PaymentDate) {
    try {
      this.loading.begin()

      await API.payment.setInvoice(payment)

      await API.payment.sendNotificationAboutPayment(payment)
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  // Получить семестры, соответствующие уровню знаний студента
  getAvailableSemestersForStudent(studentId: number) {
    const student = this.active_students.find((s) => s.id === studentId)
    if (!student || !student.level?.id) return []

    return this.semesters.filter(
      (semester) => semester.level_knowledge?.id === student.level?.id && semester.is_active
    )
  }

  // Получить семестры, соответствующие уровню знаний выбранных студентов
  getAvailableSemestersForSelectedStudents() {
    if (this.selectStudents.length === 0) {
      return this.semesters.filter((semester) => semester.is_active)
    }

    // Если выбран только один студент
    if (this.selectStudents.length === 1) {
      return this.getAvailableSemestersForStudent(this.selectStudents[0])
    }

    // Если выбрано несколько студентов, находим семестры, подходящие для всех
    const selectedStudents = this.active_students.filter((student) =>
      this.selectStudents.includes(student.id)
    )

    // Группируем студентов по уровню знаний
    const studentsByLevel: Record<string, Student[]> = {}
    selectedStudents.forEach((student) => {
      const levelId = student.level?.id
      if (levelId) {
        if (!studentsByLevel[levelId]) {
          studentsByLevel[levelId] = []
        }
        studentsByLevel[levelId].push(student)
      }
    })

    // Возвращаем семестры для каждого уровня знаний
    const result: Semester[] = []
    Object.keys(studentsByLevel).forEach((levelId) => {
      const semestersForLevel = this.semesters.filter(
        (semester) => semester.level_knowledge?.id === Number(levelId) && semester.is_active
      )
      result.push(...semestersForLevel)
    })

    return result
  }

  clear() {
    this.offices = []
    this.semesters = []
    this.active_students = []
    this.knowledge_level = []
    this.selectStudents = []

    this.isDragging = false
    this.lastSelectedId = null
    this.isAddNote = false
    this.isActiveTeacher = true

    this.pagination.totalCount = 0
    this.pagination.currentPage = 1
    this.pagination.limit = 10

    this.loading.reset()
  }
}

const model = new StudentsModel()

export default model
