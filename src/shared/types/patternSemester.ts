import { KnowledgeLevel } from './knowledgeLevel'
import { Office } from './office'
import { Schedule } from './schedule'

export interface PatternSemesterBase {
  price: number
  max_count: number
  description: string
}

export interface PatternSemester extends PatternSemesterBase {
  id: number
  office: Office
  schedule: Schedule
}

export interface CreatePatternSemesterDTO extends PatternSemesterBase {}

export interface UpdatePatternSemesterDTO extends PatternSemesterBase {}
