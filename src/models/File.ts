import { makeAutoObservable } from 'mobx'

class FileModel {
  file: Blob | null = null
  files: File[] = []
  url: string = ''
  name: string = ''
  size: number = 0
  type: string = ''

  constructor() {
    makeAutoObservable(this)
  }

  setFileData(file: File, url: string) {
    this.url = url
    this.name = file.name
    this.size = file.size
    this.type = file.type
    this.file = file
  }

  addFiles(newFiles: File[]) {
    this.files = [...this.files, ...newFiles]
  }

  clearFiles() {
    this.files = []
  }

  removeFile(index: number) {
    this.files = this.files.filter((_, i) => i !== index)
  }
}

export default FileModel
