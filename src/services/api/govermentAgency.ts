import { GovermentAgency, ResponseList } from 'shared/types'

import fetch from './fetch'

export const list = async () =>
  await fetch.get<ResponseList<GovermentAgency>>('/govermentagencies/')

export const post = async (name: string) =>
  await fetch.post<GovermentAgency>('/govermentagencies/', { name })

export const remove = async (id: number) => await fetch.delete(`/govermentagencies/detailed/${id}`)

export const update = async (name: string, id: number) =>
  await fetch.put(`/govermentagencies/detailed/${id}/`, { name })
