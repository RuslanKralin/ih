import { ResponseList, Schedule, ScheduleBase } from 'shared/types'
import { getQueryParams } from 'shared/helpers'

import fetch from './fetch'

const ENDPOINT_BASE = '/schedules/'

export const list = async (searchParams?: { [key: string]: string }) =>
  await fetch.get<ResponseList<Schedule>>(`${ENDPOINT_BASE}${getQueryParams({ ...searchParams })}`)

export const get = async (id: number) => await fetch.get<Schedule>(`/schedule/detailed/${id}/`)

export const create = async (schedule: ScheduleBase): Promise<Schedule> =>
  await fetch.post(`${ENDPOINT_BASE}`, schedule)

export const remove = async (id: number) => await fetch.delete(`schedule/detailed/${id}`)

export const update = async (id: number, schedule: ScheduleBase) =>
  await fetch.put(`schedule/detailed/${id}/`, schedule)
