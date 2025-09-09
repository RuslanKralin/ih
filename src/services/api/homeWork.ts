import { CreateHomeWorkrDTO, HomeWork } from 'shared/types'

import fetch from './fetch'

const ENDPOINT_BASE = '/homework/'
const ENDPOINT_BASE_FILES = '/homeworkfiles/'
const ENDPOINT_BASE_LIST = '/homeworks/'

export const get = async (id: number) => await fetch.get<HomeWork>(`${ENDPOINT_BASE}detailed/${id}`)

export const list = async (id: number) => await fetch.get<HomeWork[]>(`/homeworkbysemestr/${id}`)

export const post = async (homeWork: CreateHomeWorkrDTO) =>
  await fetch.post<{ id: number }>(`${ENDPOINT_BASE_LIST}`, homeWork)

export const edit = async (homework: HomeWork, id: number) =>
  await fetch.patch(`${ENDPOINT_BASE}detailed/${id}/`, { ...homework })

export const remove = async (id: number) => await fetch.delete(`${ENDPOINT_BASE}detailed/${id}`)

export const removeFile = async (id: number) =>
  await fetch.delete(`${ENDPOINT_BASE_FILES}detailed/${id}/`)

export const postHomeworksFiles = async (homeWorkId: number, files: File[]) => {
  const formData = new FormData()

  files.forEach((file) => {
    formData.append(`file`, file)
    formData.append(`filename`, file.name)
  })
  formData.append('homework', homeWorkId.toString())

  return await fetch.post(`${ENDPOINT_BASE_FILES}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}
