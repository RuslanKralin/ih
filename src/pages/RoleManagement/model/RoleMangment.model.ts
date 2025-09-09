import { makeAutoObservable } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import { showErrorsToasts } from 'shared/consts'
import { Account, CreateAccountDTO, UpdateAccountDTO } from 'shared/types'
import LoadingModel from 'models/Loading'

class RoleManagmentModel {
  accounts: Account[] = []

  loading: LoadingModel

  constructor() {
    makeAutoObservable(this)

    this.loading = new LoadingModel()
  }

  async get() {
    try {
      this.loading.begin()

      const data = await API.auth.list()

      this.accounts = data.results
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async create(values: CreateAccountDTO) {
    try {
      this.loading.begin()

      await API.auth.create(values)

      // toast.success('Пользователь добавлен успешно!')

      await this.get()
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  async update(id: number, values: UpdateAccountDTO) {
    try {
      this.loading.begin()

      await API.auth.update(id, values)

      // toast.success('Пользователь обновлен успешно!')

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

      await API.auth.remove(id)

      // toast.success('Пользователь удален успешно!')

      await this.get()
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.end()
    }
  }

  clear() {
    this.accounts = []
    this.loading.reset()
  }
}

const model = new RoleManagmentModel()

export default model
