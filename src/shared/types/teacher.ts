import { KnowledgeLevel } from './knowledgeLevel'
import { Semester } from './semester'

export interface TeacherBase {
  name_ru: string
  surname_ru: string
  middle_ru: string

  name_en: string
  surname_en: string
  middle_en: string

  is_active: boolean
  is_native: boolean
  can_children: boolean
  can_test: boolean
  can_ielts: boolean

  email: string
  notice: string
  phone: string
  skype: string
}

export interface Teacher extends TeacherBase {
  id: number
  level: KnowledgeLevel
  semesters: Semester[]
}

export interface CreateTeacherDTO extends TeacherBase {
  level: number | null
}

export interface UpdateTeacherDTO extends TeacherBase {
  level: number | null
}
