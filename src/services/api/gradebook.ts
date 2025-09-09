import { Gradebook, ResponseList } from 'shared/types'
import { getQueryParams } from 'shared/helpers'

import fetch from './fetch'

const ENDPOINT_BASE = '/journal/'
const ENDPOINT_BASE_LIST = '/journals/'

export const getBySemester = async (semester_id: number) =>
  await fetch.get<ResponseList<Gradebook>>(`journalbysemester/${semester_id}`)

export const list = async (searchParams?: { [key: string]: string }) =>
  await fetch.get<ResponseList<Gradebook>>(
    `${ENDPOINT_BASE_LIST}${getQueryParams({ ...searchParams })}`
  )

export const create = async (gradebook: {
  date: number
  status: string
  semester: number
  student: number
}) => await fetch.post<Gradebook>('/journalcreate/', gradebook)

export const update = async (
  id: number,
  gradebook: {
    date: number
    status: string
    semester: number
    student: number
  }
) => await fetch.put<Gradebook>(`${ENDPOINT_BASE}detailed/${id}/`, gradebook)

export const generate = async (semester_id: number) =>
  await fetch.get(`${ENDPOINT_BASE}generate/${semester_id}`)

export const remove = async (id: number) => await fetch.delete(`${ENDPOINT_BASE}detailed/${id}/`)
