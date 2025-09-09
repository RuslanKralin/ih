import {
  CreateStudentDTO,
  CreateStudentPriceDTO,
  ResponseList,
  ResultsTests,
  Student,
  StudentHistory,
  StudentPrice,
  UpdateStudentDTO,
  UpdateStudentPriceDTO
} from 'shared/types'
import { getQueryParams } from 'shared/helpers'

import fetch from './fetch'

const ENDPOINT_BASE_VARIANT = '/student/'

export const list = async (searchParams?: { [key: string]: string }) =>
  await fetch.get<ResponseList<Student>>(`/students/${getQueryParams({ ...searchParams })}`)

export const get = async (id: number) =>
  await fetch.get<Student>(`${ENDPOINT_BASE_VARIANT}detailed/${id}`)

export const create = async (student: CreateStudentDTO) =>
  await fetch.post(`/student/create/`, student)

export const update = async (id: number, student: UpdateStudentDTO) =>
  await fetch.put(`${ENDPOINT_BASE_VARIANT}update/${id}/`, student)

export const remove = async (id: number) =>
  await fetch.delete(`${ENDPOINT_BASE_VARIANT}delete/${id}/`)

export const getHistory = async (id: number) =>
  await fetch.get<StudentHistory>(`/studenthistory/${id}`)

export const getResultsTests = async (id: number) =>
  await fetch.get<ResultsTests[]>(`/resulttestbystudent/${id}`)

export const listStudentPrices = async (searchParams?: { [key: string]: string }) =>
  await fetch.get<ResponseList<StudentPrice>>(
    `/student_price/${getQueryParams({ ...searchParams })}`
  )

export const createStudentPrice = async (studentPrice: CreateStudentPriceDTO) =>
  await fetch.post(`/student_price/create/`, studentPrice)

export const updateStudentPrice = async (id: number, studentPrice: UpdateStudentPriceDTO) =>
  await fetch.put(`/student_price/${id}/`, studentPrice)

export const sendEmail = async (email: { email: string; theme: string; message: string }) =>
  await fetch.post(`/email/`, email)
