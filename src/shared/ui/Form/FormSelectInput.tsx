import { useState, useMemo } from 'react'
import {
  Box,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  ListSubheader,
  TextField,
  InputAdornment
} from '@mui/material'
import { IoSearch } from 'react-icons/io5'
import { useFormikContext } from 'formik'

const containsText = (text: string, searchText: string) =>
  text.toLowerCase().indexOf(searchText.toLowerCase()) > -1

const allOptions = ['Option One', 'Option Two', 'Option Three', 'Option Four']

interface Props {
  label?: string
  field: string
  disabled?: boolean
  size?: 'medium' | 'small'
  multiple?: boolean
  options: { [key: string]: string }
  sx?: { [key: string]: any }
}

export default function FormSelectInput({
  label,
  field,
  sx,
  disabled,
  options,
  size,
  multiple = false
}: Props) {
  const { touched, values, errors, setFieldValue } = useFormikContext<{
    [key: string]: any
  }>()
  const [selectedOption, setSelectedOption] = useState(options[0])

  const [searchText, setSearchText] = useState('')
  const displayedOptions = useMemo(
    () => allOptions.filter((option) => containsText(option, searchText)),
    [searchText]
  )

  return (
    <Box sx={{ m: 10 }}>
      <FormControl fullWidth error={touched[field] && Boolean(errors[field])}>
        <InputLabel id={field}>{label}</InputLabel>
        <Select
          sx={{
            ...sx,
            '& .MuiInputBase-input.Mui-disabled': {
              WebkitTextFillColor: '#000000'
            }
          }}
          // Disables auto focus on MenuItems and allows TextField to be in focus
          disabled={disabled}
          MenuProps={{ autoFocus: false }}
          labelId={field}
          id={field}
          // value={selectedOption}
          label={label}
          value={values[field]}
          multiple={multiple}
          size={size}
          error={touched[field] && Boolean(errors[field])}
          onChange={(e) => {
            setFieldValue(field, e.target.value)
          }}
          onClose={() => setSearchText('')}

          // renderValue={() => selectedOption}
        >
          <ListSubheader>
            <TextField
              size="small"
              autoFocus
              placeholder="Поиск"
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <IoSearch />
                  </InputAdornment>
                )
              }}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== 'Escape') {
                  // Prevents autoselecting item while typing (default Select behaviour)
                  e.stopPropagation()
                }
              }}
            />
          </ListSubheader>
          {/* {displayedOptions.map((option, i) => (
            <MenuItem key={i} value={option}>
              {option}
            </MenuItem>
          ))} */}
          {Object.entries(options).map(([key, text]) => (
            <MenuItem key={key} value={key}>
              {text}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  )
}
