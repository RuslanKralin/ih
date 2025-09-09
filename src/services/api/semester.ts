import { CreateSemesterDTO, ResponseList, Semester, UpdateSemesterDTO } from 'shared/types'
import { getQueryParams } from 'shared/helpers'

import fetch from './fetch'

const ENDPOINT_BASE = '/semester/'
const ENDPOINT_BASE_LIST = '/semesters/'

export const list = async (searchParams?: { [key: string]: string }) =>
  await fetch.get<ResponseList<Semester>>(
    `${ENDPOINT_BASE_LIST}${getQueryParams({ ...searchParams })}`
  )

export const get = async (id: number) => await fetch.get<Semester>(`${ENDPOINT_BASE}detailed/${id}`)

export const create = async (semester: CreateSemesterDTO) =>
  await fetch.post<Semester>('/semestercreate/', { ...semester })

export const edit = async (semester: UpdateSemesterDTO, id: number) =>
  await fetch.put(`/semesterupdate/${id}/`, { ...semester })

export const remove = async (id: number) => await fetch.delete(`${ENDPOINT_BASE}detailed/${id}`)
