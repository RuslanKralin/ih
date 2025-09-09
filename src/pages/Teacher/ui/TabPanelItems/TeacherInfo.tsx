import { Avatar, Box, Chip, Link, Typography } from '@mui/material'
import { FaCheckCircle } from 'react-icons/fa'

function stringToColor(string: string) {
  let hash = 0
  let i

  /* eslint-disable no-bitwise */
  for (i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash)
  }

  let color = '#'

  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff
    color += `00${value.toString(16)}`.slice(-1)
  }
  /* eslint-enable no-bitwise */

  return color
}

function stringAvatar(fullName: string) {
  const nameParts = fullName ? fullName.split(' ') : ['']
  const firstLetterOfName = nameParts[0] ? nameParts[0][0]?.toLocaleUpperCase() : ''
  const secondLetterOfName = nameParts[1] ? nameParts[1][0]?.toLocaleUpperCase() : ''

  return {
    children: firstLetterOfName + (secondLetterOfName || firstLetterOfName),
    sx: {
      bgcolor: stringToColor(fullName || ''),
      width: '150px',
      height: '150px',
      fontSize: '4rem'
    }
  }
}

interface Props {
  fullName: string
  email: string
  isActive: boolean
  onClick?: () => void
}

function TeacherInfo({ fullName, email, onClick, isActive }: Props) {
  return (
    <Box sx={{ display: 'flex', gap: '20px', alignItems: 'center' }} onClick={onClick}>
      <Box>
        <Avatar {...stringAvatar(fullName)} />
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <Box sx={{ fontSize: '4rem' }}>
          <Typography sx={{ color: 'black', fontSize: '2rem' }}>{`${fullName}`}</Typography>
        </Box>
        <Box sx={{ color: 'grey', fontSize: '2rem' }}>{email}</Box>
        {isActive ? (
          <Chip
            sx={{ width: 'fit-content', display: 'flex', justifyContent: 'start' }}
            size="medium"
            label="Активный"
            variant="outlined"
            icon={<FaCheckCircle size={25} color="green" />}
          />
        ) : (
          <Chip
            sx={{
              width: 'fit-content',
              display: 'flex',
              justifyContent: 'start',
              color: ({ palette }) => palette.error.light,
              fontWeight: 'bold'
            }}
            size="medium"
            label="Не активный"
            variant="outlined"
          />
        )}
      </Box>
    </Box>
  )
}

export default TeacherInfo
