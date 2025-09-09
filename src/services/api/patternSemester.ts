import {
  CreatePatternSemesterDTO,
  PatternSemester,
  ResponseList,
  Semester,
  UpdatePatternSemesterDTO
} from 'shared/types'
import { getQueryParams } from 'shared/helpers'

import fetch from './fetch'

const ENDPOINT_BASE = '/patternsemester/'

export const list = async (searchParams?: { [key: string]: string }) =>
  await fetch.get<ResponseList<PatternSemester>>(
    `${ENDPOINT_BASE}${getQueryParams({ ...searchParams })}`
  )

export const get = async (id: number) =>
  await fetch.get<PatternSemester>(`${ENDPOINT_BASE}detailed/${id}`)

export const create = async (patternSemester: CreatePatternSemesterDTO) =>
  await fetch.post<Semester>(`${ENDPOINT_BASE}create/`, { ...patternSemester })

export const update = async (id: number, patternSemester: UpdatePatternSemesterDTO) =>
  await fetch.put(`${ENDPOINT_BASE}detailed/${id}/`, { ...patternSemester })

export const remove = async (id: number) => await fetch.delete(`${ENDPOINT_BASE}detailed/${id}`)
