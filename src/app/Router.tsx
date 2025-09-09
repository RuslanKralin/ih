import { observer } from 'mobx-react-lite'
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Navigate
} from 'react-router-dom'

import {
  CreateStudent,
  CreateTeacher,
  Directory,
  Gradebook,
  Gradebooks,
  Main,
  RoleManagement,
  Semesters,
  Student,
  Students,
  Teacher,
  Teachers,
  Schedule
} from 'pages'
import { ROUTES } from 'shared/consts'

import { Layout } from './Layout'
import { ProtectedRoute } from 'shared/ui'
import { AccessRoute, Operation } from 'shared/types'

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path={ROUTES.DEFAULT} element={<Layout />}>
        <Route path={ROUTES.DEFAULT} element={<Main />} />
        <Route
          path={ROUTES.GRADEBOOK}
          element={
            <ProtectedRoute operation={Operation.get} route={AccessRoute.gradebooks}>
              <Gradebook />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.GRADEBOOKS}
          element={
            <ProtectedRoute operation={Operation.get} route={AccessRoute.gradebooks}>
              <Gradebooks />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.SCHEDULE}
          element={
            <ProtectedRoute operation={Operation.get} route={AccessRoute.schedule}>
              <Schedule />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.NEW_STUDENT}
          element={
            <ProtectedRoute operation={Operation.get} route={AccessRoute.students}>
              <CreateStudent />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.STUDENT}
          element={
            <ProtectedRoute operation={Operation.get} route={AccessRoute.students}>
              <Student />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.STUDENTS}
          element={
            <ProtectedRoute operation={Operation.get} route={AccessRoute.students}>
              <Students />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.TEACHER}
          element={
            <ProtectedRoute operation={Operation.get} route={AccessRoute.teachers}>
              <Teacher />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.TEACHERS}
          element={
            <ProtectedRoute operation={Operation.get} route={AccessRoute.teachers}>
              <Teachers />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.NEW_TEACHER}
          element={
            <ProtectedRoute operation={Operation.get} route={AccessRoute.teachers}>
              <CreateTeacher />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.ROLE_MANAGEMENT}
          element={
            <ProtectedRoute operation={Operation.get} route={AccessRoute.role_managment}>
              <RoleManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.DIRECTORY}
          element={
            <ProtectedRoute operation={Operation.get} route={AccessRoute.directory}>
              <Directory />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.SEMESTERS}
          element={
            <ProtectedRoute operation={Operation.get} route={AccessRoute.semesters}>
              <Semesters />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to={ROUTES.DEFAULT} replace />} />
      </Route>
    </>
  )
)

function Router() {
  return <RouterProvider router={router} />
}

export default observer(Router)
