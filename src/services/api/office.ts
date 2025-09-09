import { CreateOfficeDTO, Office, ResponseList, UpdateOfficeDTO } from 'shared/types'

import fetch from './fetch'

const ENDPOINT_BASE = '/office/'

export const list = async () => await fetch.get<ResponseList<Office>>(ENDPOINT_BASE)

export const get = async () => await fetch.get<Office>(ENDPOINT_BASE)

export const post = async ({ address, city_id }: CreateOfficeDTO) =>
  await fetch.post<Office>(ENDPOINT_BASE, {
    address,
    city_id,
    lantitude: 0,
    longitude: 0,
    is_active: true
  })

export const update = async ({ id, address, city_id }: UpdateOfficeDTO) =>
  await fetch.put(`office/detailed/${id}/`, {
    address,
    city_id,
    lantitude: 0,
    longitude: 0,
    is_active: true
  })

export const remove = async (id: number) => await fetch.delete(`office/detailed/${id}`)
