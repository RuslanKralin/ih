import { Semester } from './semester'
import { Student } from './student'

export interface PaymentBase {
  day: string
  month: string
  year: string
  price: number
  status: PaymentStatus
  bepaid?: number
}

export interface Payment extends PaymentBase {
  id: number
  student: Student
  semester: Semester
}

export interface CreatePaymentDTO extends PaymentBase {
  student: number
  semester: number
}

export interface PaymentDate {
  day: number
  month: number
  year: number
}

export enum PaymentStatus {
  N = 'Н',
  T = 'Т',
  BN = 'БН',
  EMPTY = 'Пустая'
}
