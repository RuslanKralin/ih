import { ResponseList } from 'shared/types'
import { CreateDocumentDTO, Document } from 'shared/types'

import fetch from './fetch'

const ENDPOINT_BASE = '/documents/'

export const list = async () => await fetch.get<ResponseList<Document>>(ENDPOINT_BASE)

export const post = async (data: CreateDocumentDTO) => {
  const formData = new FormData()

  formData.append('name', data.name)
  formData.append('file', data.file)

  return await fetch.post<Document>(ENDPOINT_BASE, formData)
}

export const remove = async (id: number) => await fetch.delete(`${ENDPOINT_BASE}${id}/`)

export const generateDocumentFromPattern = async (data: {
  documentId: number
  studentId: number
}) =>
  await fetch.get(
    `/replaced_document?document_id=${data.documentId}&student_id=${data.studentId}`,
    data
  )
