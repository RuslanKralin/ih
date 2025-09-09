import { jwtDecode } from 'jwt-decode'
import { makeAutoObservable } from 'mobx'

import { RootStore } from 'stores/Root'
import { API } from 'services'
import { UserType } from 'shared/types'

const ACCESS_TOKEN = 'ACCESS_TOKEN'
const REFRESH_TOKEN = 'REFRESH_TOKEN'

class AuthorizationModel {
  readonly rootStore: RootStore

  accessToken: string | null = null
  isAuthorized: boolean = false
  userRole: UserType | null = null

  constructor(rootStore: RootStore) {
    makeAutoObservable(this)
    this.rootStore = rootStore

    this.init()
  }

  async init() {
    this.accessToken = await this.getAccessToken()
  }

  async getAccessToken() {
    const access = localStorage.getItem(ACCESS_TOKEN) || ''
    const refresh = localStorage.getItem(REFRESH_TOKEN) || ''

    if (access) {
      const decodedToken: { exp: number; user_type: UserType } = jwtDecode(access)
      const expirationTime = decodedToken.exp * 1000
      const currentTime = Date.now()

      this.setRole(decodedToken.user_type)

      if (expirationTime < currentTime) {
        try {
          this.rootStore.loading.begin()

          const data = await API.auth.refresh(refresh)

          this.setAccessToken(data.access)
          this.isAuthorized = true
        } finally {
          this.rootStore.loading.end()
        }
      } else {
        this.isAuthorized = true
      }
    }

    return access ?? ''
  }

  setAccessToken(access: string) {
    this.accessToken = access

    localStorage.setItem(ACCESS_TOKEN, access)
  }

  setRefreshToken(refresh: string) {
    localStorage.setItem(REFRESH_TOKEN, refresh)
  }

  setRole(role: UserType) {
    this.userRole = role
  }

  unauthorize() {
    this.isAuthorized = false
    localStorage.removeItem(ACCESS_TOKEN)
    localStorage.removeItem(REFRESH_TOKEN)
  }

  async signIn(value: { email: string; password: string }) {
    try {
      this.rootStore.loading.begin()

      const data = await API.auth.signIn(value)

      this.setAccessToken(data.access)
      this.setRefreshToken(data.refresh)
      this.setRole(data.user_type)

      this.rootStore.permissions.init()
      this.isAuthorized = true
    } finally {
      this.rootStore.loading.end()
    }
  }
}

export default AuthorizationModel
