export interface PatternScheduleBase {
  monday: string
  tuesday: string
  wednesday: string
  thursday: string
  friday: string
  saturday: string
  sunday?: string
}

export interface PatternSchedule extends PatternScheduleBase {
  id: number
}
