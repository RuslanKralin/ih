import { makeAutoObservable, runInAction } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import PaginationModel from 'models/Pagination'
import { Office, City, CreateOfficeDTO, UpdateOfficeDTO } from 'shared/types'

class OfficeModel {
  isAddNote: boolean = false
  officeData: Office[] = []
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

      const [dataCities, dataOffices] = await Promise.all([API.cities.get(), API.office.list()])

      runInAction(() => {
        this.citiesData = dataCities.results
        this.officeData = dataOffices.results
      })
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async create({ address, city_id }: CreateOfficeDTO) {
    try {
      this.loading.begin()

      await API.office.post({ address, city_id })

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

      await API.office.remove(id)

      await this.get()
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }

  async update({ id, city_id, address }: UpdateOfficeDTO) {
    try {
      this.loading.begin()

      await API.office.update({ id, city_id, address })

      await this.get()
    } catch (err: any) {
      toast.error(err)
    } finally {
      this.loading.end()
    }
  }
}

const model = new OfficeModel()

export default model
