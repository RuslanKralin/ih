export interface GradebookBase {
  date: number
  status: string
  semester: number
  student: Student
}

export interface Gradebook extends GradebookBase {
  id: number
}

interface Student {
  id: number
  name_ru: string
  surname_ru: string
  middle_ru: string
  email: string
  phone: string
}
