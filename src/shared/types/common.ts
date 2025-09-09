export interface TableColumn {
  key: string
  title: string
  getValue?: (item?: any) => any
  isSortable?: boolean
  ascending?: (isSort: boolean) => void
  width?: string
  children?: TableColumn[]
  cellProps?: (item?: any) => { sx?: any }
}

export interface ColumnGroup {
  title: string
  key: string
  children: TableColumn[]
}

export interface AuthorizationToken {
  access: string
  refresh: string
  user_type: UserType
}

export enum UserType {
  admin = 'admin',
  head_teacher = 'head_teacher',
  bookkeeper = 'bookkeeper',
  staff = 'staff',
  user = 'user'
}

export enum AccessRoute {
  students = 'students',
  payment = 'payment',
  teachers = 'teachers',
  semesters = 'semesters',
  gradebooks = 'gradebooks',
  directory = 'directory',
  role_managment = 'role_managment',
  schedule = 'schedule'
}

export enum Operation {
  get = 'get',
  create = 'post',
  update = 'put',
  delete = 'delete'
}

export interface QueryPaginationParams {
  limit?: string
  page?: string
  rowsPerPage?: string
}

export type QueryParams = { [key: string]: any } & QueryPaginationParams

export interface ResponseList<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}
