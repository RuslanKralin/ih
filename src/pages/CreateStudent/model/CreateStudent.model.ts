import { makeAutoObservable, runInAction } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import {
  Office,
  KnowledgeLevel,
  Student,
  CreateStudentDTO,
  Schedule,
  Semester,
  Phone,
  Teacher,
  Test
} from 'shared/types'

class CreateStudentModel {
  loading: LoadingModel
  KnowledgeLevelData: KnowledgeLevel[] = []
  offices: Office[] = []
  want_offices: Office[] = []
  want_schedule: Schedule[] = []
  semester: Semester[] = []
  phonesToCreate: Phone[] = [{ number: '', owner: '', student: 0 }]
  studentId: number | null = null
  teachers: Teacher[] = []
  test?: Test

  constructor() {
    makeAutoObservable(this)

    this.loading = new LoadingModel()
  }

  setTest(testData: {
    testDate: Date | null
    testLecturer: number | null
    testLevel: number | null
    testNotice: string
  }) {
    if (testData.testDate && testData.testLecturer && testData.testLevel) {
      this.test = {
        date: testData.testDate,
        lecturer: testData.testLecturer,
        level: testData.testLevel,
        notice: testData.testNotice || '',
        student: this.studentId || 0
      }
    } else {
      this.test = undefined
    }
  }

  async get() {
    try {
      this.loading.begin()

      const [dataOffices, dataLevel, dataSchedule, dataSemester, dataTeachers] = await Promise.all([
        API.office.list(),
        API.knowledgeLevel.list(),
        API.schedule.list(),
        API.semester.list({
          is_active: 'true'
        }),
        API.teacher.list()
      ])

      runInAction(() => {
        this.offices = dataOffices.results
        this.KnowledgeLevelData = dataLevel
        this.want_schedule = dataSchedule.results
        this.semester = dataSemester.results
        this.teachers = dataTeachers.results
      })
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async create(student: CreateStudentDTO, semesterId: number) {
    try {
      this.loading.begin()

      const createdStudent = (await API.student.create(student)) as Student

      const response = (await API.group.addStudent({
        semester: semesterId,
        student: createdStudent.id
      })) as { id: number; semester: number; student: number }

      this.studentId = response.id

      if (this.phonesToCreate && this.phonesToCreate.length > 0) {
        const phonesWithStudentId = this.phonesToCreate.map((phone) => ({
          ...phone,
          student: createdStudent.id
        }))

        const validPhones = phonesWithStudentId.filter((phone) => phone.number)

        if (validPhones.length > 0) {
          await Promise.all(validPhones.map((phone) => API.phone.create(phone)))
        }
      }

      if (this.test) {
        try {
          const testData = {
            ...this.test,
            student: createdStudent.id
          }

          await API.test.create(testData)
        } catch (testErr: any) {
          toast.error(`Ошибка при создании теста: ${testErr}`)
        }
      }

      // toast.success('Студент успешно создан!')
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }
}

const model = new CreateStudentModel()

export default model
