import { AxiosError } from 'axios'
import { toast } from 'react-toastify'

interface ErrorResponse {
  [key: string]: string[]
}

export async function errorInterceptor(error: AxiosError<ErrorResponse>) {
  const { response } = error

  if (!response) {
    toast.error('Ошибка сети')
    return Promise.reject(error)
  }

  if (response.status === 400 || response.status === 500) {
    for (const [key, value] of Object.entries(response.data)) {
      toast.error(`${key}: ${value.join(', ')}`)
    }
  }

  return Promise.reject(error)
}
