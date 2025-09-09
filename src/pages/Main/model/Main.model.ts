import { debounce } from '@mui/material'
import { makeAutoObservable, runInAction } from 'mobx'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import PaginationModel from 'models/Pagination'
import { showErrorsToasts } from 'shared/consts'
import { Office, Schedule, Semester, Student, Teacher } from 'shared/types'

class MainModel {
  semesters: Semester[] = []
  offices: Office[] = []
  all_schedule: Schedule[] = []
  teachers: Teacher[] = []
  semester?: Semester
  students?: Student[]
  filteredStudents?: Student[]

  loading: LoadingModel
  pagination: PaginationModel

  constructor() {
    makeAutoObservable(this)

    this.loading = new LoadingModel()
    this.pagination = new PaginationModel()
  }

  debounceGet = debounce(this.get, 500)

  async getSemester(id: number) {
    try {
      this.loading.begin()

      const semesterData = await API.semester.get(id)

      runInAction(() => {
        this.semester = semesterData
        this.students = semesterData.students
        this.filteredStudents = semesterData.students
      })
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.reset()
    }
  }

  howToSortStudentCount(isSort: boolean) {
    isSort
      ? (this.semesters = this.semesters.sort((a, b) => a.student_count - b.student_count))
      : (this.semesters = this.semesters.sort((a, b) => b.student_count - a.student_count))
  }
  howToSortStudentsAge(isSort: boolean) {
    isSort
      ? (this.students = this.semester?.students.sort((a, b) => a.birth - b.birth))
      : (this.students = this.semester?.students.sort((a, b) => b.birth - a.birth))
  }

  async get(searchParams: { [key: string]: string }) {
    try {
      this.loading.begin()

      const [semestersData, dataOffices, dataSchedule, dataTeachers] = await Promise.all([
        API.semester.list({
          is_active: 'true'
        }),
        API.office.list(),
        API.schedule.list(),
        API.teacher.list()
      ])

      runInAction(() => {
        this.semesters = semestersData.results
        this.offices = dataOffices.results
        this.all_schedule = dataSchedule.results
        this.teachers = dataTeachers.results
        this.pagination.totalCount = semestersData.count
      })
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.reset()
    }
  }

  filterStudentsBySurname(query: string) {
    if (!this.students) return

    if (!query.trim()) {
      this.filteredStudents = this.students
      return
    }

    runInAction(() => {
      this.filteredStudents = this.students?.filter((student) =>
        student.surname_ru.toLowerCase().includes(query.toLowerCase())
      )
    })
  }

  filterStudentsByPhone(query: string) {
    if (!this.students) return
    console.log(query)
    if (!query.trim()) {
      this.filteredStudents = this.students
      return
    }

    runInAction(() => {
      this.filteredStudents = this.students?.filter((student) => student.phone.includes(query))
    })
  }

  clear() {
    this.semesters = []
    this.semester = undefined
    this.students = []
    this.filteredStudents = []

    this.offices = []
    this.all_schedule = []

    this.teachers = []
  }
}

const model = new MainModel()

export default model
