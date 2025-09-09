import { Graduation, GraduationCreateDTO, GraduationUpdateDTO, ResponseList } from 'shared/types'
import { getQueryParams } from 'shared/helpers'

import fetch from './fetch'

const ENDPOINT_BASE = '/graduation/'

export const list = async (searchParams?: { [key: string]: string }) =>
  await fetch.get<ResponseList<Graduation>>(
    `${ENDPOINT_BASE}${getQueryParams({ ...searchParams })}`
  )

export const create = async (graduation: GraduationCreateDTO) =>
  await fetch.post<Graduation>(`${ENDPOINT_BASE}`, graduation)

export const update = async (id: number, graduation: GraduationUpdateDTO) =>
  await fetch.put<Graduation>(`${ENDPOINT_BASE}detailed/${id}/`, graduation)

export const remove = async (id: number) => await fetch.delete(`${ENDPOINT_BASE}detailed/${id}/`)
