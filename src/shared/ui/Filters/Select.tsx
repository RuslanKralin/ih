import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Autocomplete, Box, Button, Paper, TextField } from '@mui/material'

type Props = {
  id: number
  label?: string
  name: string
  activeFilter: number
  setActiveFilter: (newActiveFilter: number) => void
  data: { label: string; id: number }[]
  title?: string
  startIcon?: JSX.Element
  endIcon?: JSX.Element
  type?: string
}

function TableSearchFilter({
  id,
  name,
  title,
  label,
  startIcon,
  data,
  activeFilter,
  setActiveFilter
}: Props) {
  let [searchParams, setSearchParams] = useSearchParams('')

  const [selectValue, setSelectValue] = useState<{ label: string; id: number } | null>(null)

  const handleSelect = (selectedOption: { label: string; id: number } | null) => {
    if (selectedOption) {
      setActiveFilter && setActiveFilter(0)
      setSelectValue(selectedOption)
      setSearchParams((searchParams) => {
        searchParams.set(name, String(selectedOption.id))
        return searchParams
      })
    }
  }

  return (
    <Box>
      <Button
        onClick={() => {
          setActiveFilter(activeFilter === id ? 0 : id) // TO DO вместо 0 null
        }}
        variant="outlined"
        startIcon={startIcon}
        sx={{
          color: ({ palette }) => palette.primary.dark,
          borderColor: ({ palette }) => palette.grey[300],
          position: 'relative',
          bgcolor: activeFilter === id ? ({ palette }) => palette.grey[100] : '',
          whiteSpace: 'nowrap'
        }}
      >
        {title}
      </Button>

      {activeFilter === id && (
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
          <Autocomplete
            sx={{ width: 300 }}
            value={selectValue}
            options={data}
            getOptionLabel={(option) => option.label}
            onChange={(event, value) => handleSelect(value)}
            onInputChange={(event, newInputValue, reason) => {
              if (reason !== 'reset') {
                setSelectValue(null)
                setSearchParams((searchParams) => {
                  searchParams.delete(name)
                  return searchParams
                })
              } else {
                setSelectValue({ label: newInputValue, id: -1 })
              }
            }}
            renderInput={(params) => <TextField {...params} label={label} />}
            noOptionsText={'Совпадений не найдено'}
          />
        </Paper>
      )}
    </Box>
  )
}

export default TableSearchFilter
