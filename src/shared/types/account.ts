export interface AccountBase {
  email: string
  password: string
  user_type: string
  is_active?: string
  created_at?: string
  updated_at?: string
}

export interface Account extends AccountBase {
  id: number
}

export interface CreateAccountDTO {
  email: string
  password: string
  user_type: string
}

export interface UpdateAccountDTO {
  email: string
  user_type: string
}

export interface ChangePasswordAccountDTO {
  password: string
  password2: string
  old_password: string
}
