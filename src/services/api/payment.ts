import { CreatePaymentDTO, Payment, PaymentDate, ResponseList } from 'shared/types'
import fetch from './fetch'

const ENDPOINT_BASE = '/payment/'
const ENDPOINT_BASE_LIST = '/payments/'

const ENDPOINT_BASE_BEPAIID = '/bepaid/'

export const create = async (payment: CreatePaymentDTO) => {
  return await fetch.post(`${ENDPOINT_BASE}create/`, payment)
}

export const listOfPayments = async (studentId: number) => {
  return await fetch.get<ResponseList<Payment>>(`${ENDPOINT_BASE_LIST}?student=${studentId}`)
}

export const setInvoice = async (payment: PaymentDate) => {
  const params = new URLSearchParams()
  Object.entries(payment).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value))
    }
  })

  return await fetch.post(`${ENDPOINT_BASE}setinvoice/?${params.toString()}`)
}

export const sendNotificationAboutPayment = async (payment: PaymentDate) => {
  const params = new URLSearchParams()
  Object.entries(payment).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value))
    }
  })

  return await fetch.post(`${ENDPOINT_BASE_BEPAIID}createdate/?${params.toString()}`)
}
