import { Dayjs } from 'dayjs'
import { Office } from './office'
import { Schedule } from './schedule'
import { Teacher } from './teacher'
import { Student } from './student'
import { KnowledgeLevel } from './knowledgeLevel'

export interface SemesterBase {
  name: string
  link: string
  max_count: number
  price: number
  is_adult: boolean
  group_name: string | number | null
}

export interface Semester extends SemesterBase {
  is_active: boolean
  id: number
  office: Office
  students: Student[]
  lecture1: Teacher
  lecture2: Teacher | null
  schedule: Schedule
  date_start: number
  date_to: number
  term_payment: number
  level_knowledge: KnowledgeLevel
  next_level_knoweledge: KnowledgeLevel
  student_count: number
}

export interface CreateSemesterDTO extends SemesterBase {
  is_active: boolean
  office: number | null
  lecture1: null | number
  lecture2: null | number
  schedule: null | number
  date_start: null | number
  date_to: null | number
  term_payment: null | number
  level_knowledge: null | KnowledgeLevel | number
  next_level_knoweledge: null | KnowledgeLevel | number
}

export interface UpdateSemesterDTO extends SemesterBase {
  name: string
  is_active: boolean
  office: number | null
  lecture1: number | null
  lecture2: number | null
  schedule: number | null
  date_start: number | Dayjs | null
  date_to: number | Dayjs | null
  term_payment: number | Dayjs | null
  knowledge_level_to: number | null
  level_knowledge: any // TODO: fix types
  next_level_knoweledge: any // TODO: fix types
  // level_knowledge: null | KnowledgeLevel
}
