import { KnowledgeLevel } from 'shared/types'

import fetch from './fetch'

export const list = async () => await fetch.get<KnowledgeLevel[]>('/levelknowledge/')

export const post = async (short_name: string, description: string, cef: string) =>
  await fetch.post<KnowledgeLevel>('/levelknowledge/', {
    short_name,
    description,
    cef
  })

export const update = async ({ id, short_name, description, cef }: KnowledgeLevel) =>
  await fetch.put(`/levelknowledge/detailed/${id}/`, {
    short_name,
    description,
    cef
  })

export const remove = async (id: number) => await fetch.delete(`/levelknowledge/detailed/${id}`)
