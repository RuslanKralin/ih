export interface OfficeBase {
  address: string
  latitude: number
  longitude: number
  is_active: boolean
  city_id: number
  city_name: string
}

export interface Office extends OfficeBase {
  id: number
}

export interface CreateOfficeDTO {
  city_id: number
  address: string
}

export interface UpdateOfficeDTO {
  id: number
  city_id: number
  address: string
}
