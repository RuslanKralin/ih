import { makeAutoObservable, runInAction } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import { PatternSchedule, PatternScheduleBase } from 'shared/types'
import { showErrorsToasts } from 'shared/consts'

class PatternScheduleModel {
  isAddNote: boolean = false
  patternSchedule: PatternSchedule[] = []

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

      const dataSchedule = await API.patternSchedule.list()

      this.patternSchedule = dataSchedule.results
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async create(schedule: PatternScheduleBase) {
    try {
      this.loading.begin()

      await API.patternSchedule.create(schedule)

      this.toggleShowAddNote()
      // toast.success('Расписание успешно создано!')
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

      await API.patternSchedule.remove(id)

      //  toast.success('Расписание успешно удалено!')
      await this.get()
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async update(id: number, schedule: PatternScheduleBase) {
    try {
      this.loading.begin()

      await API.patternSchedule.update(id, schedule)

      //  toast.success('Расписание успешно изменено!')
      await this.get()
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }
}

const model = new PatternScheduleModel()

export default model
