import { City, ResponseList } from 'shared/types'

import fetch from './fetch'

export const get = async () => await fetch.get<ResponseList<City>>('officescity/')

export const post = async (name: string) => await fetch.post<City>('officescity/', { name })

export const update = async ({ id, name }: City) =>
  await fetch.put(`officescity/detailed/${id}/`, { name })

export const remove = async (id: number) => await fetch.delete(`officescity/detailed/${id}`)
