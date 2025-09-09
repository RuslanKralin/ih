import { makeAutoObservable } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import {
  CreatePatternSemesterDTO,
  KnowledgeLevel,
  PatternSemester,
  Office,
  Schedule,
  UpdatePatternSemesterDTO
} from 'shared/types'
import { showErrorsToasts } from 'shared/consts'

class PatternSemesterModel {
  isAddNote: boolean = false
  patternSemesters: PatternSemester[] = []
  officesData: Office[] = []
  knowledgeLevelData: KnowledgeLevel[] = []
  schedulesData: Schedule[] = []

  loading: LoadingModel

  constructor() {
    makeAutoObservable(this)
    this.loading = new LoadingModel()
  }

  toggleShowAddNote() {
    this.isAddNote = !this.isAddNote
  }

  async get() {
    try {
      this.loading.begin()

      const [dataPatternSemesters, officesData, dataKnowledgeLevel, dataSchedules] =
        await Promise.all([
          API.patternSemester.list(),
          API.office.list(),
          API.knowledgeLevel.list(),
          API.schedule.list()
        ])

      this.patternSemesters = dataPatternSemesters.results
      console.log(this.patternSemesters)
      this.officesData = officesData.results
      console.log(this.officesData)
      this.knowledgeLevelData = dataKnowledgeLevel
      this.schedulesData = dataSchedules.results
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async create(patternSemester: CreatePatternSemesterDTO) {
    try {
      this.loading.begin()

      await API.patternSemester.create(patternSemester)

      this.toggleShowAddNote()

      //  toast.success('Шаблон семестра успешно создано!')
      await this.get()
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async update(id: number, patternSemester: UpdatePatternSemesterDTO) {
    try {
      this.loading.begin()

      await API.patternSemester.update(id, patternSemester)

      //  toast.success('Шаблон семестра успешно изменено!')
      await this.get()
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async remove(id: number) {
    try {
      this.loading.begin()

      await API.patternSemester.remove(id)

      // toast.success('Шаблон семестра успешно удалено!')
      await this.get()
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }
}

const model = new PatternSemesterModel()

export default model
