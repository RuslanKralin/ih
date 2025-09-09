import { KnowledgeLevel } from './knowledgeLevel'

import { Semester } from './semester'

export type StudentBase = {
  name_ru: string
  surname_ru: string
  middle_ru: string

  name_en: string
  surname_en: string
  middle_en: string

  birth: number
  is_active: boolean
  is_adult: boolean

  work: string
  email: string
  skype: string
  notice: string
  phone: string
  address: string
}

export interface Student extends StudentBase {
  id: number
  level: KnowledgeLevel
  semesters: Semester[]
  phones: Phone[]
}

export interface CreateStudentDTO extends StudentBase {
  level: number
  semesterId: number
  phones?: Phone[]
}

export interface UpdateStudentDTO extends StudentBase {
  level: number
}

export interface StudentHistory extends StudentBase {
  id: number
  graduation: any
  semester: Semester[]
}

export interface Phone {
  id?: number
  number: string
  owner: string
  student: number
}

export interface Test {
  id?: number
  date: number | Date
  notice: string
  student: number
  lecturer: number
  level: number
}

export interface StudentPriceBase {
  price: number
}

export interface StudentPrice extends StudentPriceBase {
  id: number
  student: Student
  semester: Semester
}

export interface CreateStudentPriceDTO extends StudentPriceBase {
  student: number
  semester: number
}

export interface UpdateStudentPriceDTO extends StudentPriceBase {
  student: number
  semester: number
}
