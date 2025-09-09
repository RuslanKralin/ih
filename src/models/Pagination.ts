import { makeAutoObservable } from 'mobx'

class PaginationModel {
  totalCount: number = 0
  limit: number = 10
  currentPage: number = 1
  page_size: number = -1

  perPageArr: Array<number | { value: number; label: string }> = [
    5,
    10,
    20,
    { value: -1, label: 'Все' }
  ]

  constructor() {
    makeAutoObservable(this)
  }
  get offset() {
    return this.limit * this.currentPage
  }
}

export default PaginationModel
