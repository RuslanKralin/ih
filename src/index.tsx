import ReactDOM from 'react-dom/client'
import { Box } from '@mui/material'

import { App } from './app'
import styles from './Styles.module.scss'

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)

root.render(
  <Box className={styles.app}>
    <App />
  </Box>
)
