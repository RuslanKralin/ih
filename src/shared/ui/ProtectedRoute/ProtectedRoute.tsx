import React from 'react'
import { observer } from 'mobx-react-lite'

import { NoAccess } from 'pages'
import { AccessRoute, Operation } from 'shared/types'
import { useRootStore } from 'stores'

interface Props {
  children: React.ReactNode
  operation: Operation
  route: AccessRoute
}

function ProtectedRoute({ children, operation, route }: Props) {
  const { permissions } = useRootStore()

  const hasAccess = React.useMemo(() => {
    return permissions.hasAccess(operation, route)
  }, [operation, route])

  if (!hasAccess) {
    return <NoAccess />
  }

  return <>{children}</>
}

export default observer(ProtectedRoute)
