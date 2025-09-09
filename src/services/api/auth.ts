import {
  AuthorizationToken,
  ResponseList,
  Account,
  CreateAccountDTO,
  UpdateAccountDTO,
  ChangePasswordAccountDTO
} from 'shared/types'

import fetch from './fetch'

export const signIn = async (value: { email: string; password: string }) =>
  await fetch.post<AuthorizationToken>('login/', { ...value })

export const refresh = async (refresh: string) =>
  await fetch.post<{ access: string }>('token/refresh/', { refresh: refresh })

export const verify = async (access: string) => await fetch.post('token/verify/', { token: access })

export const changePassword = async (student: ChangePasswordAccountDTO) =>
  await fetch.put(`change_password/`, student)

export const list = async () => await fetch.get<ResponseList<Account>>('accounts/')

export const create = async (account: CreateAccountDTO) =>
  await fetch.post('registration/', {
    ...account,
    password2: account.password
  })

export const update = async (id: number, account: UpdateAccountDTO) =>
  await fetch.put(`accounts/detailed/${id}/`, {
    ...account,
    is_active: true
  })

export const remove = async (id: number) => await fetch.delete(`accounts/detailed/${id}/`)
