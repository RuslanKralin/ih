export interface DocumentBase {
  name: string
}

export interface Document extends DocumentBase {
  id: number
  file: string
}

export interface CreateDocumentDTO extends DocumentBase {
  file: File
}
