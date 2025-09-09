import { makeAutoObservable } from 'mobx'

import { AccessRoute, Operation, UserType } from 'shared/types'
import { RootStore } from 'stores/Root'

class PermissionsModel {
  readonly rootStore: RootStore
  _permissions: {
    [key: string]: string[]
  } = {}

  constructor(rootStore: RootStore) {
    makeAutoObservable(this)

    this.rootStore = rootStore
    this.init()
  }

  init() {
    switch (this.rootStore.authorization.userRole) {
      case UserType.admin:
        this._permissions = {
          students: ['get', 'create', 'update', 'delete'],
          payment: ['get', 'create', 'update', 'delete'],
          teachers: ['get', 'create', 'update', 'delete'],
          semesters: ['get', 'create', 'update', 'delete'],
          gradebooks: ['get', 'create', 'update', 'delete'],
          directory: ['get', 'create', 'update', 'delete'],
          role_managment: ['get', 'create', 'update', 'delete'],
          schedule: ['get', 'create', 'update', 'delete']
        }
        break
      case UserType.head_teacher:
        this._permissions = {
          students: ['get', 'create', 'update', 'delete'],
          payment: ['get', 'create', 'update', 'delete'],
          teachers: ['get', 'create', 'update', 'delete'],
          semesters: ['get', 'create', 'update', 'delete'],
          gradebooks: ['get', 'create', 'update', 'delete'],
          directory: ['get', 'create', 'update', 'delete'],
          role_managment: ['get', 'create', 'update', 'delete'],
          schedule: ['get', 'create', 'update', 'delete']
        }
        break
      case UserType.bookkeeper:
        this._permissions = {
          students: ['get', 'create', 'update', 'delete'],
          payment: ['get', 'create', 'update', 'delete'],
          teachers: [],
          semesters: [],
          gradebooks: [],
          directory: [],
          role_managment: [],
          schedule: []
        }
        break
      case UserType.staff:
        this._permissions = {
          students: ['get', 'create', 'update', 'delete'],
          semesters: ['get', 'create', 'update', 'delete'],
          gradebooks: ['get', 'create', 'update', 'delete'],
          payment: [],
          teachers: [],
          directory: [],
          role_managment: [],
          schedule: []
        }
        break
      case UserType.user:
        this._permissions = {
          students: ['get', 'create', 'update', 'delete'],
          semesters: ['get', 'create', 'update', 'delete'],
          gradebooks: ['get', 'create', 'update', 'delete'],
          payment: [],
          teachers: [],
          directory: [],
          role_managment: [],
          schedule: []
        }
        break
    }
  }

  hasAccess(operation: Operation, route: AccessRoute) {
    return this._permissions?.[route]?.includes(operation)
  }

  get getStudents() {
    return this._permissions?.[AccessRoute.students]?.includes(Operation.get)
  }

  get getGradebooks() {
    return this._permissions?.[AccessRoute.gradebooks]?.includes(Operation.get)
  }

  get getTeachers() {
    return this._permissions?.[AccessRoute.teachers]?.includes(Operation.get)
  }

  get getDirectory() {
    return this._permissions?.[AccessRoute.directory]?.includes(Operation.get)
  }

  get getSemesters() {
    return this._permissions?.[AccessRoute.semesters]?.includes(Operation.get)
  }

  get getRoleManagment() {
    return this._permissions?.[AccessRoute.role_managment]?.includes(Operation.get)
  }
  get getSchedule() {
    return this._permissions?.[AccessRoute.schedule]?.includes(Operation.get)
  }
}

export default PermissionsModel
