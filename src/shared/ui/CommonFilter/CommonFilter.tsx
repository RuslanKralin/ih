import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography
} from '@mui/material'

import { IoMdCloseCircleOutline } from 'react-icons/io'

type Props = {
  id: number
  label: string
  name: string
  title: string
  startIcon?: JSX.Element
  endIcon?: JSX.Element
  type: string
  data?: { id: number; value: string }[]
  activeFilter: number
  setActiveFilter: (newActiveFilter: number) => void
}

function TableSearchFilter({
  id,
  label,
  name,
  title,
  type = 'input',
  startIcon,
  data,
  activeFilter,
  setActiveFilter
}: Props) {
  let [searchParams, setSearchParams] = useSearchParams('')

  const [selectValue, setSelectValue] = useState<string>(searchParams.get(name) || '')
  const [inputValue, setInputValue] = useState<string>(searchParams.get(name) || '')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSelectValue(e.target.value)
    setActiveFilter(0)
    setSearchParams((searchParams) => {
      searchParams.set(name, e.target.value)
      return searchParams
    })
  }

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSearchParams((searchParams) => {
      searchParams.set('page', '1')
      searchParams.set('page_size', '5')
      searchParams.set(name, e.target.value)
      return searchParams
    })
    setInputValue(e.target.value)
  }

  return (
    <Box>
      <Button
        onClick={() => {
          activeFilter === id ? setActiveFilter(0) : setActiveFilter(id)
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
      {type === 'input' && activeFilter === id && (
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
            onChange={(e) => handleChangeInput(e)}
            inputRef={(input) => input && input.focus()}
            sx={{ width: '200px' }}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      sx={{ mr: '-1rem' }}
                      onClick={() => {
                        setInputValue('')
                        setSearchParams((searchParams) => {
                          searchParams.delete(name)
                          return searchParams
                        })
                      }}
                    >
                      <IoMdCloseCircleOutline />
                    </IconButton>
                  </InputAdornment>
                )
              }
            }}
          />
        </Paper>
      )}

      {type === 'select' && activeFilter === id && (
        <Paper
          elevation={24}
          sx={{
            zIndex: 3,
            bgcolor: ({ palette }) => palette.grey[100],
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            position: 'absolute',
            padding: '16px',
            marginTop: '8px'
          }}
        >
          <Typography variant="subtitle2">{label}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Select
              autoFocus
              size="small"
              value={selectValue}
              onChange={(e: any) => handleChange(e)}
              sx={{ width: '9rem' }}
            >
              {data &&
                data.map((item: { id: number; value: string }) => (
                  <MenuItem key={item.id} value={item.id} sx={{ padding: '1rem' }}>
                    {item.value}
                  </MenuItem>
                ))}
            </Select>
            <InputAdornment position="end">
              <IconButton
                onClick={() => {
                  setSelectValue('')
                  setSearchParams((searchParams) => {
                    searchParams.delete(name)
                    return searchParams
                  })
                }}
              >
                <IoMdCloseCircleOutline />
              </IconButton>
            </InputAdornment>
          </Box>
        </Paper>
      )}
    </Box>
  )
}

export default TableSearchFilter
