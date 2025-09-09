import { addStudentToGroupDTO, Group, ResponseList } from 'shared/types'

import fetch from './fetch'

const ENDPOINT_BASE = '/group/'
const ENDPOINT_BASE_LIST = '/groups/'

export const addStudent = async (data: addStudentToGroupDTO) =>
  await fetch.post(`${ENDPOINT_BASE_LIST}`, data)

export const remove = async (semesterId: number, studentId: number) =>
  await fetch.delete(`${ENDPOINT_BASE}deletestudent/?semester=${semesterId}&student=${studentId}`)
