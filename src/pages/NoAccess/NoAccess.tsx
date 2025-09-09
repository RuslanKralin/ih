import { useNavigate } from 'react-router-dom'
import { Box, Button, Typography } from '@mui/material'

function NoAccess() {
  const navigate = useNavigate()

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '80%',
        gap: 3
      }}
    >
      <Typography variant="h4">Нету доступа к данной странице</Typography>
      <Button onClick={() => history.back()} variant="contained" size="large">
        Вернуться назад
      </Button>
    </Box>
  )
}

export default NoAccess
