import { Dayjs } from 'dayjs'
export interface HomeWorkFile {
  id: number
  file: string
  filename: string
  homework: number
}

export interface HomeWorkBase {
  date: number | Dayjs | null
  information: string
  semester: number
  files?: HomeWorkFile[]
}

export interface HomeWork extends HomeWorkBase {
  id: number
  files?: HomeWorkFile[]
}

export interface CreateHomeWorkrDTO extends HomeWorkBase {}
