import { makeAutoObservable, runInAction, computed } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import { CreateTeacherDTO, KnowledgeLevel, Office, PatternSchedule } from 'shared/types'
import LoadingModel from 'models/Loading'

class CreateTeacherModel {
  isTeacherCreated: boolean = false

  knowledge_level: KnowledgeLevel[] = []
  want_offices: Office[] = []
  want_schedule: PatternSchedule[] = []

  loading: LoadingModel

  constructor() {
    makeAutoObservable(this)

    this.loading = new LoadingModel()
  }

  async get() {
    try {
      this.loading.begin()

      const [dataOffices, dataLevel, dataSchedule] = await Promise.all([
        API.office.list(),
        API.knowledgeLevel.list(),
        API.patternSchedule.list()
      ])

      runInAction(() => {
        this.knowledge_level = dataLevel
        this.want_offices = dataOffices.results
        this.want_schedule = dataSchedule.results
      })
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async create(teacher: CreateTeacherDTO) {
    try {
      this.loading.begin()

      await API.teacher.create(teacher)

      this.isTeacherCreated = true
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }
}

const model = new CreateTeacherModel()

export default model
