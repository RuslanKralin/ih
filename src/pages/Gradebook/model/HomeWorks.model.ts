import { makeAutoObservable, runInAction } from 'mobx'
import { toast } from 'react-toastify'

import { API } from 'services'
import LoadingModel from 'models/Loading'
import { showErrorsToasts } from 'shared/consts'
import { HomeWork, HomeWorkBase } from 'shared/types'
import FileModel from 'models/File'

class HomeWorkModel {
  homeWorks?: HomeWork[] = []
  homeWork?: HomeWork
  homeWorkId: number = 0

  isEditHomeWork: boolean = false

  loading: LoadingModel

  fileModel: FileModel

  constructor() {
    makeAutoObservable(this)

    this.loading = new LoadingModel()

    this.fileModel = new FileModel()
  }

  toggleEditHomeWork(homeWorkId: number) {
    this.homeWorkId = homeWorkId
    this.isEditHomeWork = !this.isEditHomeWork
  }
  async getHomeWorkById(id: number) {
    try {
      this.loading.begin()

      const [homeWorkData] = await Promise.all([API.homeworks.get(this.homeWorkId)])

      console.log(homeWorkData)

      runInAction(() => {
        this.homeWork = homeWorkData
      })
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.reset()
    }
  }
  async getListHomeWork(id: number) {
    try {
      this.loading.begin()

      const [homeWorksData] = await Promise.all([API.homeworks.list(id)])

      runInAction(() => {
        this.homeWorks = homeWorksData
      })
    } catch (err: any) {
      showErrorsToasts(err)
    } finally {
      this.loading.reset()
    }
  }
  async post(homeWork: HomeWorkBase, files?: File[]) {
    try {
      this.loading.begin()

      const response = await API.homeworks.post(homeWork)

      // Получаем ID созданного задания
      const homeWorkId = response.id

      if (files && files.length > 0 && homeWorkId) {
        await API.homeworks.postHomeworksFiles(homeWorkId, files)
      }

      // toast.success('Домашняя работа успешно добавлена!')
    } catch (error: any) {
      toast.error(error)
    } finally {
      this.loading.end()
    }
  }

  async createHomeWorkFile(file: File, id: number) {
    try {
      this.loading.begin()

      await API.homeworks.postHomeworksFiles(id, [file])

      // toast.success('Файл домашней работы успешно добавлен!')

      // Обновляем список домашних работ, чтобы увидеть новый файл
      if (this.homeWork && this.homeWork.id === id) {
        await this.getHomeWorkById(id)
      }
    } catch (error: any) {
      toast.error('Ошибка при добавлении файла: ' + error)
    } finally {
      this.loading.end()
    }
  }

  async update(homeWork: HomeWork) {
    try {
      this.loading.begin()

      await API.homeworks.edit(homeWork, this.homeWorkId)

      // toast.success('Домашняя работа успешно изменена!')
    } catch (error: any) {
      toast.error(error)
    } finally {
      this.loading.end()
    }
  }

  async delete(id: number) {
    try {
      this.loading.begin()

      await API.homeworks.remove(id)

      // toast.success('Домашняя работа успешно удалена!')
    } catch (error: any) {
      toast.error(error)
    } finally {
      this.loading.end()
    }
  }
  async deleteFile(id: number, gradebookId: number) {
    try {
      this.loading.begin()

      await API.homeworks.removeFile(id)

      // toast.success('Файл домашней работы успешно удален!')

      await this.getListHomeWork(gradebookId)
    } catch (error: any) {
      toast.error(error)
    } finally {
      this.loading.end()
    }
  }
  clear() {}
}

const model = new HomeWorkModel()

export default model
