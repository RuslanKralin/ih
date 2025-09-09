export interface GraduationBase {
  persent: number
  s: string
  w: string
  certification: string
  student: number
  semester: number
}

export interface Graduation extends GraduationBase {
  id: number
}

export interface GraduationCreateDTO extends GraduationBase {}

export interface GraduationUpdateDTO extends GraduationBase {}
