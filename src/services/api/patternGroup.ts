import {
  CreatePatternGroupDTO,
  UpdatePatternGroupDTO,
  PatternGroup,
  ResponseList
} from 'shared/types'

import fetch from './fetch'

const ENDPOINT_BASE = '/patterngroup'

export const get = async () => await fetch.get<ResponseList<PatternGroup>>(ENDPOINT_BASE)

export const post = async (data: CreatePatternGroupDTO) =>
  await fetch.post<PatternGroup>(`${ENDPOINT_BASE}/create/`, data)

export const update = async (id: number, data: UpdatePatternGroupDTO) =>
  await fetch.put(`${ENDPOINT_BASE}/detailed/${id}/`, data)

export const remove = async (id: number) => await fetch.delete(`${ENDPOINT_BASE}/detailed/${id}/`)
