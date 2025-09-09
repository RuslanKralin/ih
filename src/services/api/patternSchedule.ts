import { PatternSchedule, PatternScheduleBase, ResponseList } from 'shared/types'
import { getQueryParams } from 'shared/helpers'

import fetch from './fetch'

const ENDPOINT_BASE = '/patternschedule/'

export const list = async (searchParams?: { [key: string]: string }) =>
  await fetch.get<ResponseList<PatternSchedule>>(
    `${ENDPOINT_BASE}${getQueryParams({ ...searchParams })}`
  )

export const get = async (id: number) => await fetch.get<PatternSchedule>(`${ENDPOINT_BASE}${id}/`)

export const create = async (schedule: PatternScheduleBase) =>
  await fetch.post(`${ENDPOINT_BASE}`, schedule)

export const remove = async (id: number) => await fetch.delete(`${ENDPOINT_BASE}${id}/`)

export const update = async (id: number, schedule: PatternScheduleBase) =>
  await fetch.put(`${ENDPOINT_BASE}${id}/`, schedule)
