import { toast } from 'react-toastify'

//TO DO СМОТРЕТЬ НА ТИП ОШИБКУ {
//   "semseter": "7",
//   "student": 37
// }

export const showErrorsToasts = (err: any) => {
  if (err.response?.data) {
    // Если есть структурированный ответ с ошибками
    for (const [key, value] of Object.entries(err.response.data)) {
      toast.error(`${key}: ${value}`)
    }
  } else {
    // Если произошла другая ошибка
    toast.error(err.message || 'Произошла ошибка')
  }
}
