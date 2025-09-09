import { Box, CircularProgress } from '@mui/material'

function Spinner() {
  return (
    <Box display="flex" justifyContent="center" alignItems="center">
      <CircularProgress />
    </Box>
  )
}

export default Spinner
