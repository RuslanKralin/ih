import { makeAutoObservable, runInAction } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import {
  CreatePaymentDTO,
  Document,
  KnowledgeLevel,
  Office,
  Payment,
  PaymentDate,
  Phone,
  ResultsTests,
  Schedule,
  Semester,
  Student,
  StudentHistory,
  StudentPrice,
  Teacher
} from 'shared/types'
import { showErrorsToasts } from 'shared/consts'

class StudentModel {
  id: number = 0
  name_ru: string = ''
  surname_ru: string = ''
  middle_ru: string = ''

  name_en: string = ''
  surname_en: string = ''
  middle_en: string = ''

  birth: number = 0
  work: string = ''
  email: string = ''
  phones: Phone[] = []
  address: string = ''
  skype: string = ''
  notice: string = ''
  is_active: boolean = false
  is_adult: boolean = false
  level?: KnowledgeLevel

  offices: Office[] = []
  schedule: Schedule[] = []
  studenthistory: StudentHistory = {} as StudentHistory
  resultsTests: ResultsTests[] = []
  testTeacherName: number | null = null
  testLevelName: number | null = null
  teachers: Teacher[] = []

  studentPrices: StudentPrice[] = []

  payments: Payment[] = []
  semesters: Semester[] = []
  all_semestrs: Semester[] = []
  all_levels: KnowledgeLevel[] = []
  documents: Document[] = []

  loading: LoadingModel

  isEdit: boolean = true
  activeTabIndex: number = 0
  isShowLoading: boolean = false
  tableLoading: LoadingModel

  constructor() {
    makeAutoObservable(this)

    this.loading = new LoadingModel()
    this.tableLoading = new LoadingModel()
    this.tableLoading.reset()
  }

  async get(id: number, isShowLoading: boolean) {
    try {
      isShowLoading && this.loading.begin()

      const [
        dataStudent,
        dataOffices,
        dataSchedule,
        semestersData,
        dataLevels,
        dataHistory,
        resultsTests,
        // dataStudentPrices,
        dataPayments,
        dataDocuments,
        dataTeachers
      ] = await Promise.all([
        API.student.get(id),
        API.office.list(),
        API.schedule.list(),
        API.semester.list(),
        API.knowledgeLevel.list(),
        API.student.getHistory(id),
        API.student.getResultsTests(id),
        // API.student.listStudentPrices({ student: String(id) }),
        API.payment.listOfPayments(id),
        API.document.list(),
        API.teacher.list()
      ])

      runInAction(() => {
        this.fromJSON(dataStudent)
        this.offices = dataOffices.results
        this.schedule = dataSchedule.results
        this.all_semestrs = semestersData.results
        this.all_levels = dataLevels
        this.studenthistory = dataHistory
        this.resultsTests = resultsTests
        // this.studentPrices = dataStudentPrices.results
        this.payments = dataPayments.results
        this.documents = dataDocuments.results
        this.teachers = dataTeachers.results

        if (this.resultsTests && this.resultsTests.length > 0) {
          const testResult = this.resultsTests[0]
          if (testResult.lecturer) {
            this.testTeacherName = testResult.lecturer
          }
          if (testResult.level) {
            this.testLevelName = testResult.level
          }
        }
      })
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.reset()
    }
  }

  // Метод для установки уровня знаний студента
  setLevel(levelId: number) {
    const level = this.all_levels.find((level) => level.id === levelId)
    if (level) {
      runInAction(() => {
        this.level = level
      })
    }
  }

  async update(student: any) {
    try {
      this.loading.begin()

      if (typeof student.birth !== 'number') {
        student.birth = Math.floor(new Date(student.birth).getTime())
      }

      const phonesToUpdate: Phone[] = student.phones || []

      const currentPhones = [...this.phones]

      delete student.phones // Предотвращение дублирования

      // Если есть результаты тестирования в базе
      if (this.resultsTests && this.resultsTests.length > 0) {
        const testResult = this.resultsTests[0]
        await API.test.update({
          id: testResult.id,
          date: Math.floor(new Date(student.dateTest).getTime()),
          lecturer: student.resultTestTeacher,
          level: student.testLevel,
          notice: student.testGrate || '',
          student: this.id
        })
      } else {
        // Если результатов тестирования нет, создаем новый
        await API.test.create({
          date: Math.floor(new Date(student.dateTest).getTime()),
          lecturer: student.resultTestTeacher,
          level: student.testLevel,
          notice: student.testGrate || '',
          student: this.id
        })
      }

      await API.student.update(this.id, student)

      if (phonesToUpdate.length > 0) {
        const phonePromises = []

        for (const newPhone of phonesToUpdate) {
          if (newPhone.id) {
            const existingPhone = currentPhones.find((p) => p.id === newPhone.id)

            if (existingPhone) {
              const numberChanged = existingPhone.number !== newPhone.number
              const ownerChanged = existingPhone.owner !== newPhone.owner

              if (numberChanged || ownerChanged) {
                newPhone.student = this.id
                phonePromises.push(API.phone.update(newPhone.id, newPhone))
              }
            }
          } else {
            newPhone.student = this.id
            if (newPhone.number) {
              phonePromises.push(API.phone.create(newPhone))
            }
          }
        }

        if (phonePromises.length > 0) {
          await Promise.all(phonePromises)
        }
      }

      if (student.semesterPrices && typeof student.semesterPrices === 'object') {
        // Создаем массив промисов для параллельного выполнения
        const pricePromises = []

        // Обрабатываем каждую цену семестра
        for (const [semesterIdStr, price] of Object.entries(student.semesterPrices)) {
          const semesterId = Number(semesterIdStr)
          const semester = this.semesters.find((sem) => sem.id === semesterId)

          if (!semester) {
            continue
          }

          // Если цена не изменилась, пропускаем
          const standardPrice = Number(semester.price)
          const priceNumber = Number(price)

          if (priceNumber === standardPrice) {
            continue
          }

          // Проверяем, есть ли уже кастомная цена
          const hasCustomPrice = this.isStudentHaveCustomPriceForSemester(semesterId)

          // Обновляем или создаем цену
          if (hasCustomPrice) {
            pricePromises.push(this.updateStudentPrice(priceNumber, semesterId))
          } else {
            pricePromises.push(this.createStudentPrice(priceNumber, semesterId))
          }
        }

        // Ждем завершения всех запросов на обновление цен
        if (pricePromises.length > 0) {
          await Promise.all(pricePromises)
        }
      }

      toast.success('Студент успешно изменён!')

      await this.get(this.id, false)
    } catch (err: any) {
      toast.error(err)
      await this.get(this.id, true)
    } finally {
      this.loading.end()
    }
  }

  async removePhone(id: number) {
    try {
      this.loading.begin()

      await API.phone.remove(id)
      await this.get(this.id, true)
      // toast.success('Телефон успешно удалён!')
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async addStudent(semesterId: number) {
    try {
      this.tableLoading.begin()

      const semester = this.all_semestrs.find((sem) => sem.id === semesterId)

      if (
        semester?.max_count &&
        semester?.student_count &&
        semester?.max_count <= semester?.student_count
      ) {
        toast.error('В семестре нет мест!')
        return
      }

      await API.group.addStudent({ semester: semesterId, student: this.id })

      // toast.success('Студент успешно добавлен в семестр!')
      await this.get(this.id, false)
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.tableLoading.reset()
    }
  }

  async deleteStudent(semesterId: number) {
    try {
      this.tableLoading.begin()

      await API.group.remove(semesterId, this.id)

      // toast.success('Студент успешно удалён из семестра!')
      await this.get(this.id, false)
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.tableLoading.reset()
    }
  }

  isStudentInSemester(semesterId: number): boolean {
    return this.semesters.some((semester) => semester.id === semesterId)
  }

  isStudentHaveCustomPriceForSemester(semesterId: number) {
    return this.studentPrices.find((price) => price.semester?.id === semesterId) || null
  }

  howToSortMaxCount(isSort: boolean) {
    isSort
      ? (this.all_semestrs = this.all_semestrs.sort((a, b) => a.max_count - b.max_count))
      : (this.all_semestrs = this.all_semestrs.sort((a, b) => b.max_count - a.max_count))
  }

  async createStudentPrice(price: number, semesterId: number) {
    try {
      this.loading.begin()

      await API.student.createStudentPrice({ price, semester: semesterId, student: this.id })

      await this.get(this.id, true)
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async createPayment(payment: CreatePaymentDTO) {
    try {
      this.loading.begin()

      await API.payment.create(payment)

      await this.get(this.id, true)
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async updateStudentPrice(price: number, semesterId: number) {
    try {
      this.loading.begin()

      const studentPrice = this.studentPrices.find((price) => price.semester?.id === semesterId)

      if (studentPrice?.id) {
        await API.student.updateStudentPrice(studentPrice?.id, {
          price,
          semester: semesterId,
          student: this.id
        })
      }

      await this.get(this.id, true)
    } catch (err: any) {
      toast.error(err)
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

  async sendEmail(email: { email: string; theme: string; message: string }) {
    try {
      this.loading.begin()

      if (!email) {
        toast.error('Поле email не может быть пустым!')
        return
      }

      await API.student.sendEmail(email)

      // toast.success('Письмо успешно отправлено!')
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  fromJSON(data: Student) {
    this.id = data.id
    this.name_ru = data.name_ru
    this.surname_ru = data.surname_ru
    this.middle_ru = data.middle_ru
    this.name_en = data.name_en
    this.surname_en = data.surname_en
    this.middle_en = data.middle_en
    this.birth = data.birth
    this.work = data.work
    this.email = data.email
    this.address = data.address
    this.phones = data.phones.map((phone) => ({ ...phone }))
    this.skype = data.skype
    this.notice = data.notice
    this.is_active = data.is_active
    this.is_adult = data.is_adult
    this.level = data.level
    this.semesters = data.semesters
  }
}

const model = new StudentModel()

export default model
