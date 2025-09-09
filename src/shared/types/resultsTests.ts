export interface ResultsTestsBase {
  date: string
  notice: string
  level: number
  student: number
  lecturer: number
}

export interface ResultsTests extends ResultsTestsBase {
  id: number
}
