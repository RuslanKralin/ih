import { Test } from 'shared/types'

import fetch from './fetch'

const ENDPOINT_BASE = '/resultstest/'
const ENDPOINT_BASE_DETAIL = '/resulttest/detailed/'

export const create = async (test: Test) => await fetch.post<Test>(`${ENDPOINT_BASE}`, test)

export const update = async (test: Test) =>
  await fetch.put<Test>(`${ENDPOINT_BASE_DETAIL}${test.id}/`, test)
