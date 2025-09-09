import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography
} from '@mui/material'
import { IoMdCloseCircleOutline } from 'react-icons/io'
import { MainModel } from 'pages/Main/model'

type Props = {
  id: number
  label?: string
  // name: string
  title?: string
  startIcon?: JSX.Element
  endIcon?: JSX.Element
  type?: string
  data?: { id: number; value: string }[]
  activeFilter?: number
  setActiveFilter?: (newActiveFilter: number) => void
}

function InputNew({
  id,
  label,
  title,
  type = 'input',
  startIcon,
  activeFilter,
  setActiveFilter
}: Props) {
  const [inputValue, setInputValue] = useState<string>('')

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    {
      title === 'Фамилия' && MainModel.filterStudentsBySurname(value)
    }
    {
      title === 'Телефон' && MainModel.filterStudentsByPhone(value)
    }
  }

  const handleClear = () => {
    setInputValue('')
  }

  return (
    <Box>
      <Button
        onClick={() => {
          if (setActiveFilter) {
            setActiveFilter(activeFilter === id ? 0 : id)
          }
        }}
        variant="outlined"
        startIcon={startIcon}
        sx={{
          color: ({ palette }) => palette.primary.dark,
          borderColor: ({ palette }) => palette.grey[300],
          position: 'relative',
          bgcolor: activeFilter === id ? ({ palette }) => palette.grey[100] : ''
        }}
      >
        {title}
      </Button>
      {activeFilter === id && (
        <Paper
          elevation={24}
          sx={{
            bgcolor: ({ palette }) => palette.grey[100],
            zIndex: 3,
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            position: 'absolute',
            padding: '16px',
            marginTop: '8px'
          }}
        >
          <Typography variant="subtitle2">{label}</Typography>
          <TextField
            size="small"
            label={title}
            value={inputValue}
            onChange={handleChangeInput}
            autoFocus
            sx={{ width: '200px' }}
            InputProps={{
              endAdornment: inputValue ? (
                <InputAdornment position="end">
                  <IconButton edge="end" onClick={handleClear}>
                    <IoMdCloseCircleOutline />
                  </IconButton>
                </InputAdornment>
              ) : null
            }}
          />
        </Paper>
      )}
    </Box>
  )
}

export default InputNew
