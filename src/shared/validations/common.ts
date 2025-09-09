import * as Yup from 'yup'

export const emailValidation = (required = true) => {
  let schema = Yup.string().email('Невалидная почта')

  return required ? schema.required('Обязательное поле') : schema
}
export const passwordValidation = () =>
  Yup.string().min(5, 'Минимальное число символов 5').required('Обязательное поле')

export const commonStringValidation = (min: number = 3, max: number = 15, required = true) => {
  let schema = Yup.string()
    .min(min, `Минимальное число символов ${min}`)
    .max(max, `Максимальное число символов ${max}`)

  return required ? schema.required('Обязательное поле') : schema
}

export const commonStringTimeValidation = (min: number = 2, max: number = 11) =>
  Yup.string()
    .min(min, `Минимальное число символов ${min}`)
    .max(max, `Максимальное число символов ${max}`)

export const commonNumberValidation = (min: number = 3, max: number = 15, required = true) => {
  let schema = Yup.string()
    .min(min, `Минимальное число символов ${min}`)
    .max(max, `Максимальное число символов ${max}`)

  return required ? schema.required('Обязательное поле') : schema
}

export const dateValidation = () => Yup.date().required('Обязательное поле')
