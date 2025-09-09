import { useMemo } from 'react'
import { configure } from 'mobx'
import { observer } from 'mobx-react-lite'
import { ThemeProvider, createTheme } from '@mui/material'
import { ToastContainer } from 'react-toastify'

import 'react-toastify/dist/ReactToastify.css'

import { SignIn } from 'pages'
import { RootStoreProvider, useRootStore } from 'stores'

import { defaultTheme } from './theme'
import Router from './Router'

configure({
  reactionScheduler: (f) => setTimeout(f)
})

function App() {
  const { authorization } = useRootStore()
  const theme = useMemo(() => createTheme(defaultTheme), [])

  return (
    <ThemeProvider theme={theme}>
      <RootStoreProvider>{authorization.isAuthorized ? <Router /> : <SignIn />}</RootStoreProvider>
      <ToastContainer autoClose={1000} />
    </ThemeProvider>
  )
}

export default observer(App)
