import { makeAutoObservable } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import PaginationModel from 'models/Pagination'
import { KnowledgeLevel } from 'shared/types'

class KnowledgeLevelModel {
  isAddNote: boolean = false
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

      const data = await API.knowledgeLevel.list()

      this.KnowledgeLevelData = data
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async create(short_name: string, description: string, cef: string) {
    try {
      this.loading.begin()

      await API.knowledgeLevel.post(short_name, description, cef)

      await this.get()
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async remove(id: number) {
    try {
      this.loading.begin()

      await API.knowledgeLevel.remove(id)

      await this.get()
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async update({ id, short_name, description, cef }: KnowledgeLevel) {
    try {
      this.loading.begin()

      await API.knowledgeLevel.update({ id, short_name, description, cef })

      await this.get()
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }
}

const model = new KnowledgeLevelModel()

export default model
