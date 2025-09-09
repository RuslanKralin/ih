import { makeAutoObservable } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import PaginationModel from 'models/Pagination'
import { GovermentAgency } from 'shared/types'

class GovermentAgencyModel {
  isAddNote: boolean = false
  govBodiesData: GovermentAgency[] = []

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

      const data = await API.govermentAgency.list()

      this.govBodiesData = data.results
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async create(name: string) {
    try {
      this.loading.begin()

      await API.govermentAgency.post(name)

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

      await API.govermentAgency.remove(id)

      await this.get()
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async update(id: number, name: string) {
    try {
      this.loading.begin()

      await API.govermentAgency.update(name, id)

      await this.get()
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }
}

const model = new GovermentAgencyModel()

export default model
