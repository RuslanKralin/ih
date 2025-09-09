import { AxiosError } from 'axios'

import { RootStore } from 'stores'

export async function unauthorizedInterceptor(error: AxiosError) {
  const { response } = error

  if (response?.status === 401 || response?.status === 403) {
    RootStore.authorization.init()
  }

  return await Promise.reject(error)
}
