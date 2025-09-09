import { Avatar, Box, Chip, Typography } from '@mui/material'
import { observer } from 'mobx-react-lite'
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
  const firstLetterOfName = fullName.split(' ')[0][0].toLocaleUpperCase()
  const secondLetterOfName = fullName.split(' ')[1][0].toLocaleUpperCase()

  return {
    children: firstLetterOfName + secondLetterOfName,
    sx: {
      bgcolor: stringToColor(fullName),
      width: '150px',
      height: '150px',
      fontSize: '4rem'
    }
  }
}

interface Props {
  id?: number
  fullName: string
  email: string
  isActive: boolean
  birthDate?: number // дата рождения в секундах (timestamp)
  onClick?: () => void
}

// Функция для расчета возраста в годах
function calculateAge(birthDateInSeconds?: number): string {
  if (!birthDateInSeconds) return 'Не указан'
  
  const birthDate = new Date(birthDateInSeconds * 1000)
  const today = new Date()
  
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  
  // Если день рождения еще не наступил в этом году
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  
  return `${age} ${getAgeWord(age)}`
}

// Функция для правильного склонения слова "год"
function getAgeWord(age: number): string {
  const lastDigit = age % 10
  const lastTwoDigits = age % 100
  
  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return 'лет'
  }
  
  if (lastDigit === 1) {
    return 'год'
  }
  
  if (lastDigit >= 2 && lastDigit <= 4) {
    return 'года'
  }
  
  return 'лет'
}

function StudentInfo({ id, fullName, email, onClick, isActive, birthDate }: Props) {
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
        <Box sx={{ color: 'grey', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Typography variant="body1" sx={{ fontWeight: 500 }}>Возраст:</Typography>
          <Typography variant="body1">{calculateAge(birthDate)}</Typography>
        </Box>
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
            label="В АРХИВЕ"
            variant="outlined"
          />
        )}
      </Box>
    </Box>
  )
}

export default observer(StudentInfo)
