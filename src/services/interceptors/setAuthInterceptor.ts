import { InternalAxiosRequestConfig } from 'axios'

import { RootStore } from 'stores'

export function setAuthInterceptor(config: InternalAxiosRequestConfig) {
  const token = localStorage.getItem('ACCESS_TOKEN')

  if (config.headers) {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    } else {
      delete config.headers.Authorization
    }
  }

  return config
}
