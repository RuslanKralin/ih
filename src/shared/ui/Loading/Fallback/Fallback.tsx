import { Stack } from '@mui/material'

import { Spinner } from '../Spinner'

function Fallback() {
  return (
    <Stack sx={{ width: '100%', height: '100%', justifyContent: 'center' }}>
      <Spinner />
    </Stack>
  )
}

export default Fallback
