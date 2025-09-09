export interface GroupBase {
  semester: number
  student: number
}

export interface Group extends GroupBase {
  id: number
}

export interface addStudentToGroupDTO extends GroupBase {}
