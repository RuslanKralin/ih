import { CreateTeacherDTO, ResponseList, Teacher, UpdateTeacherDTO } from 'shared/types'
import { getQueryParams } from 'shared/helpers'

import fetch from './fetch'

const ENDPOINT_BASE = '/lecturers/'

export const list = async (searchParams?: { [key: string]: string }) =>
  await fetch.get<ResponseList<Teacher>>(`${ENDPOINT_BASE}${getQueryParams({ ...searchParams })}`)

export const get = async (id: number) => await fetch.get<Teacher>(`${ENDPOINT_BASE}detailed/${id}`)

export const create = async (teacher: CreateTeacherDTO) =>
  await fetch.post(`${ENDPOINT_BASE}create/`, teacher)

export const update = async (id: number, teacher: UpdateTeacherDTO) =>
  await fetch.put(`${ENDPOINT_BASE}update/${id}/`, teacher)

export const remove = async (id: number) => await fetch.delete(`${ENDPOINT_BASE}delete/${id}/`)
