import { observer } from 'mobx-react-lite'
import { useState } from 'react'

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

import { MainModel } from '../../model'

type Props = {
  id: number
  label?: string
  title?: string
  startIcon?: JSX.Element
  activeFilter?: number
  setActiveFilter?: (newActiveFilter: number) => void
}

function Filter({ id, label, title, startIcon, activeFilter, setActiveFilter }: Props) {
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
    {
      title === 'Фамилия' && MainModel.filterStudentsBySurname('')
    }
    {
      title === 'Телефон' && MainModel.filterStudentsByPhone('')
    }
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
            type="input"
            size="small"
            label={title}
            value={inputValue}
            onChange={handleChangeInput}
            autoFocus
            sx={{ width: '200px' }}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton sx={{ mr: '-1rem' }} onClick={handleClear}>
                      <IoMdCloseCircleOutline />
                    </IconButton>
                  </InputAdornment>
                )
              }
            }}
          />
        </Paper>
      )}
    </Box>
  )
}

export default observer(Filter)
