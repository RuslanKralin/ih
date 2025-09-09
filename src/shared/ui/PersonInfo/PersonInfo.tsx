import { Avatar, Box, Link } from '@mui/material'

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
      bgcolor: stringToColor(fullName)
    }
  }
}

interface Props {
  id: number
  fullName: string
  email: string
  onClick: () => void
}

function PersonInfo({ fullName, email, onClick }: Props) {
  return (
    <Box sx={{ display: 'flex', gap: '20px' }} onClick={onClick}>
      <Avatar {...stringAvatar(fullName)} />
      <Box>
        <Box>
          <Link underline="hover" sx={{ color: 'black', cursor: 'pointer' }}>
            {`${fullName}`}
          </Link>
        </Box>
        <Box sx={{ color: 'grey' }}>{email}</Box>
      </Box>
    </Box>
  )
}

export default PersonInfo
