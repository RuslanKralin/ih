export interface ScheduleBase {
  monday: string
  monday_room?: string
  tuesday: string
  tuesday_room?: string
  wednesday: string
  wednesday_room?: string
  thursday: string
  thursday_room?: string
  friday: string
  friday_room?: string
  saturday: string
  saturday_room?: string
  sunday: string
  sunday_room?: string
}

export interface Schedule extends ScheduleBase {
  id: number
}
