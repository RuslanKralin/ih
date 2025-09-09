import { makeAutoObservable } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import PaginationModel from 'models/Pagination'
import {
  CreatePatternGroupDTO,
  KnowledgeLevel,
  PatternGroup,
  UpdatePatternGroupDTO
} from 'shared/types'

class GroupsModel {
  isAddNote: boolean = false
  GroupsData: PatternGroup[] = []
  KnowledgeLevelData: KnowledgeLevel[] = []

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

  async get() {
    try {
      this.loading.begin()

      const data = await API.patternGroup.get()
      const knowledgeLevelData = await API.knowledgeLevel.list()

      this.GroupsData = data.results
      this.KnowledgeLevelData = knowledgeLevelData
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async create(data: CreatePatternGroupDTO) {
    try {
      this.loading.begin()

      await API.patternGroup.post(data)

      await this.get()
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async update(id: number, data: UpdatePatternGroupDTO) {
    try {
      this.loading.begin()

      await API.patternGroup.update(id, data)
      await this.get() // Добавляем await для ожидания завершения обновления данных
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async remove(id: number) {
    try {
      this.loading.begin()

      await API.patternGroup.remove(id)

      await this.get()
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }
}

const model = new GroupsModel()

export default model
