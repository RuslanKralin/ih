import { debounce } from '@mui/material'
import { makeAutoObservable, runInAction } from 'mobx'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import PaginationModel from 'models/Pagination'
import { showErrorsToasts } from 'shared/consts'
import { Office, Semester } from 'shared/types'

class GradebooksModel {
  semesters: Semester[] = []
  offices: Office[] = []

  loading: LoadingModel
  pagination: PaginationModel

  constructor() {
    makeAutoObservable(this)

    this.loading = new LoadingModel()
    this.pagination = new PaginationModel()
  }

  debounceGet = debounce(this.get, 500)

  async get(searchParams: { [key: string]: string }) {
    try {
      this.loading.begin()

      const [semestersData, dataOffices] = await Promise.all([
        API.semester.list(searchParams),
        API.office.list()
      ])

      runInAction(() => {
        this.semesters = semestersData.results
        this.offices = dataOffices.results
        this.pagination.totalCount = semestersData.count
      })
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.reset()
    }
  }

  clear() {
    this.offices = []
    this.semesters = []
  }
}

const model = new GradebooksModel()

export default model
