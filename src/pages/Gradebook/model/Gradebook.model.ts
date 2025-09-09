import { toast } from 'react-toastify'
import { makeAutoObservable, runInAction } from 'mobx'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import { Gradebook, Graduation, Schedule, Semester, UpdateSemesterDTO } from 'shared/types'
import { formatDateFromSeconds } from 'shared/helpers'
import { dayAbbreviations, showErrorsToasts } from 'shared/consts'

class GradebookModel {
  gradebooks: any
  graduations: Graduation[] = []
  semester: Semester | null = null
  schedule: Schedule | null = null
  date_start: number | null = null
  date_to: number | null = null
  semesterName: string = ''

  editGradebooks: any

  editGraduations: Graduation[] = []

  isEdit: boolean = false
  isShowModalAddNewHomeWork: boolean = false

  loading: LoadingModel

  constructor() {
    makeAutoObservable(this)

    this.loading = new LoadingModel()
  }
  toggleEdit() {
    this.isEdit = !this.isEdit
  }

  toggleShowModalAddNewHomeWork() {
    this.isShowModalAddNewHomeWork = !this.isShowModalAddNewHomeWork
  }

  async get(id: number) {
    try {
      this.loading.begin()

      await API.gradebook.generate(id)

      const [gradebooksData, semesterData, graduationsData] = await Promise.all([
        API.gradebook.getBySemester(id),
        API.semester.get(Number(id)),
        API.graduation.list({ semester: String(id) })
      ])

      runInAction(() => {
        this.gradebooks = gradebooksData
        this.editGradebooks = gradebooksData
        this.semester = semesterData
        this.schedule = semesterData.schedule
        this.date_start = semesterData.date_start
        this.date_to = semesterData.date_to
        this.graduations = graduationsData.results
        this.fillOutEditGraduations()
      })
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.reset()
    }
  }
  getPeriod() {
    return (
      this.date_start &&
      this.date_to &&
      `${formatDateFromSeconds(this.date_start)} - ${formatDateFromSeconds(this.date_to)}`
    )
  }

  getScheduleString(): string {
    if (!this.schedule) {
      return 'No schedule available'
    }
    console.log(this.schedule)
    return Object.entries(this.schedule)
      .filter(([key, value]) => value !== '' && key !== 'id')
      .map(([key, value]) => {
        const day = dayAbbreviations[key] || key
        return `${day}: ${value}`
      })
      .join(', ')
  }

  saveEdit() {
    this.loading.begin()

    this.saveEditGradebooks()
    this.saveGraduations()
    this.toggleEdit()

    this.loading.end()
  }

  getEditGradebook(studentId: number, date: number) {
    // Проверяем, есть ли у нас данные для этого студента
    if (!this.editGradebooks[studentId]) return null

    // Ищем запись для указанной даты в массиве оценок студента
    return this.editGradebooks[studentId].find((g: any) => g && g.date === date)
  }

  updateEditGradebookStatus(studentId: number, status: string, date: number) {
    // Получаем объект записи журнала через getEditGradebook
    const editGradebook = this.getEditGradebook(studentId, date)

    // Если такая запись найдена, меняем её статус
    if (editGradebook) {
      editGradebook.status = status
    }
  }

  setSemesterName(name: string) {
    if (this.semester && typeof this.semester === 'object') {
      this.semester.name = name
    }
  }

  private async saveSemester(newName: string) {
    if (!this.semester) return

    try {
      const updateData: UpdateSemesterDTO = {
        ...(this.semester as any),
        name: newName,
        office: this.semester.office?.id || this.semester.office,
        lecture1: this.semester.lecture1?.id || this.semester.lecture1,
        lecture2: this.semester.lecture2?.id || this.semester.lecture2,
        schedule: this.semester.schedule?.id || this.semester.schedule
      }
      await API.semester.edit(updateData, this.semester.id)
    } catch (error) {
      console.error('Failed to update semester name:', error)
    }
  }
  async saveEditGradebooks() {
    try {
      this.loading.begin()

      const promises = []
      if (this.semester) {
        await this.saveSemester(this.semester.name)
      }
      // Перебираем всех студентов в editGradebooks
      for (const studentId in this.editGradebooks) {
        if (studentId === 'dates') continue

        // Для каждого студента перебираем все записи
        const studentGradebooks = this.editGradebooks[studentId]
        if (!Array.isArray(studentGradebooks)) continue

        for (const gradebook of studentGradebooks) {
          if (!gradebook) continue

          // Сравниваем статус с оригинальной записью
          const originalGradebook = this.gradebooks[studentId]?.find(
            (g: any) => g && g.date === gradebook.date
          )

          // Если статус изменился, обновляем запись
          if (originalGradebook && originalGradebook.status !== gradebook.status) {
            promises.push(
              API.gradebook.update(originalGradebook.id, {
                status: gradebook.status || '',
                date: gradebook.date,
                semester: this.semester?.id || 0,
                student: Number(studentId)
              })
            )
          }
        }
      }

      // Ждем завершения всех запросов
      await Promise.all(promises)

      await this.get(this.semester?.id || 0)

      // toast.success('Журнал успешно обновлён!')
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.reset()
    }
  }

  clear() {
    this.gradebooks = []
    this.semester = null
    this.schedule = null
    this.semester = null
    this.schedule = null
    this.date_start = null
    this.date_to = null
    this.isEdit = false
    this.graduations = []
    this.editGraduations = []
  }

  updateGraduation(studentId: number, field: keyof Graduation, value: string | number) {
    const existingGraduation = this.editGraduations.find(
      (graduation) => graduation.student === studentId
    )

    if (existingGraduation) {
      // @ts-ignore - игнорируем ошибку типа, так как мы знаем, что поле существует
      existingGraduation[field] = value
    } else {
      // Если записи нет, создаем новую
      const newGraduation: any = {
        student: studentId,
        semester: this.semester?.id || 0,
        persent: '',
        s: '',
        w: '',
        certification: ''
      }

      // @ts-ignore
      newGraduation[field] = value

      this.editGraduations.push(newGraduation as Graduation)
    }
  }

  fillOutEditGraduations() {
    this.editGraduations = []

    this.graduations.forEach((graduation) => {
      this.editGraduations.push({ ...graduation })
    })
  }

  async saveGraduations() {
    try {
      this.loading.begin()

      if (!this.semester?.id) {
        toast.error('Не выбран семестр')
        return
      }

      const promises = this.editGraduations.map(async (graduation) => {
        const existingGraduation = this.graduations.find((g) => g.student === graduation.student)

        if (existingGraduation) {
          return API.graduation.update(existingGraduation.id, {
            persent: graduation.persent,
            s: graduation.s,
            w: graduation.w,
            certification: graduation.certification,
            semester: this.semester?.id || 0,
            student: graduation.student
          })
        } else {
          return API.graduation.create({
            persent: graduation.persent,
            s: graduation.s,
            w: graduation.w,
            certification: graduation.certification,
            semester: this.semester?.id || 0,
            student: graduation.student
          })
        }
      })

      await Promise.all(promises)

      await this.get(this.semester.id)
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.reset()
    }
  }
}

const model = new GradebookModel()

export default model
