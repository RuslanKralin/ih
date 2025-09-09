import { makeAutoObservable, runInAction } from 'mobx'
import { toast } from 'react-toastify'
import { debounce } from '@mui/material'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import PaginationModel from 'models/Pagination'
import { Office, KnowledgeLevel, Teacher } from 'shared/types'
import { showErrorsToasts } from 'shared/consts'

class TeachersModel {
  isAddNote: boolean = false
  isActiveTeacher: boolean = true

  teachers: Teacher[] = []
  knowledge_level: KnowledgeLevel[] = []
  offices: Office[] = []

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

  toggleActiveTeacher() {
    this.isActiveTeacher = !this.isActiveTeacher
    this.get({})
  }

  debounceGet = debounce(this.get, 500)

  async get(searchParams: { [key: string]: string }) {
    try {
      this.loading.begin()

      const [dataTeachers, dataKnowledgeLevel, dataBranches] = await Promise.all([
        API.teacher.list(searchParams),
        API.knowledgeLevel.list(),
        API.office.list()
      ])

      runInAction(() => {
        this.teachers = dataTeachers.results
        this.knowledge_level = dataKnowledgeLevel
        this.pagination.totalCount = dataTeachers.count
        this.offices = dataBranches.results
      })
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async remove(id: number) {
    try {
      this.loading.begin()

      await API.teacher.remove(id)

      // toast.success('Преподаватель успешно удален!')

      await this.get({})
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  clear() {
    this.teachers = []
    this.knowledge_level = []
    this.offices = []
  }
}

const model = new TeachersModel()

export default model
