import { makeAutoObservable } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import { City } from 'shared/types'
import LoadingModel from 'models/Loading'
import PaginationModel from 'models/Pagination'

class CitiesModel {
  isAddNote: boolean = false

  citiesData: City[] = []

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

      const data = await API.cities.get()

      this.citiesData = data.results
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async create(name: string) {
    try {
      this.loading.begin()

      await API.cities.post(name)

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

      await API.cities.remove(id)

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

      await API.cities.update({ id, name })

      await this.get()
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }
}

const model = new CitiesModel()

export default model
