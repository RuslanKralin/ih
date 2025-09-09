import { Phone, ResponseList } from 'shared/types'

import fetch from './fetch'

const ENDPOINT_BASE = '/phone/'

export const list = async (searchParams?: { [key: string]: string }) =>
  await fetch.get<ResponseList<Phone>>(`${ENDPOINT_BASE}`)

export const create = async (phone: Phone) => await fetch.post<Phone>(`${ENDPOINT_BASE}`, phone)

export const update = async (id: number, phone: Phone) =>
  await fetch.put<Phone>(`${ENDPOINT_BASE}${id}/`, phone)

export const remove = async (id: number) => await fetch.delete<Phone>(`${ENDPOINT_BASE}${id}/`)
