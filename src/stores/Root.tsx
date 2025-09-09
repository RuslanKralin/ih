import { createContext, useContext } from 'react'

import AuthorizationModel from 'models/Authorization'
import LoadingModel from 'models/Loading'
import PermissionsModel from 'models/Permissions'

export class RootStore {
  readonly authorization: AuthorizationModel

  readonly permissions: PermissionsModel

  readonly loading: LoadingModel

  constructor() {
    this.loading = new LoadingModel()
    this.authorization = new AuthorizationModel(this)
    this.permissions = new PermissionsModel(this)
  }
}

const rootStore = new RootStore()

const rootStoreContext = createContext<RootStore>(rootStore)

export const RootStoreProvider = ({ children }: { children: JSX.Element }) => (
  <rootStoreContext.Provider value={rootStore}>{children}</rootStoreContext.Provider>
)
export const useRootStore = () => useContext(rootStoreContext)

export default rootStore
