import { observer } from 'mobx-react-lite'
import { useFormikContext } from 'formik'
import { FormControl, InputLabel, MenuItem, Select, IconButton, Box } from '@mui/material'
import { IoClose } from 'react-icons/io5'

interface Props {
  field: string
  label?: string
  options: { [key: string]: string }
  size?: 'medium' | 'small'
  multiple?: boolean
  variant?: 'outlined' | 'standard'
  disabled?: boolean
  sx?: { [key: string]: any }
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const FormSelect = ({
  field,
  label,
  options,
  size,
  variant,
  disabled,
  sx,
  multiple = false,
  onChange
}: Props) => {
  const { touched, values, errors, setFieldValue } = useFormikContext<{
    [key: string]: any
  }>()

  const handleClear = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    setFieldValue(field, multiple ? [] : '')
  }

  const renderValue = (selected: any) => {
    if (!selected || (Array.isArray(selected) && selected.length === 0)) return null

    if (multiple) {
      return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {(selected as string[]).map((value) => (
            <Box
              key={value}
              sx={{
                display: 'flex',
                alignItems: 'center',
                bgcolor: 'rgba(0, 0, 0, 0.08)',
                borderRadius: '16px',
                padding: '3px 8px',
                margin: '2px'
              }}
            >
              <span>{options[value]}</span>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  const newValues = (values[field] as string[]).filter((item) => item !== value)
                  setFieldValue(field, newValues)
                  return false
                }}
                onMouseDown={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                }}
                sx={{ marginLeft: 1.5, padding: '2px' }}
              >
                <IoClose fontSize="small" />
              </IconButton>
            </Box>
          ))}
        </Box>
      )
    }

    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%'
        }}
      >
        <span>{options[selected]}</span>
        {!disabled && (
          <IconButton
            size="small"
            onClick={handleClear}
            onMouseDown={(e) => {
              e.stopPropagation()
              e.preventDefault()
            }}
            sx={{ marginLeft: 1 }}
          >
            <IoClose />
          </IconButton>
        )}
      </Box>
    )
  }

  return (
    <FormControl variant={variant} fullWidth error={touched[field] && Boolean(errors[field])}>
      {(!values[field] || (Array.isArray(values[field]) && values[field].length === 0)) && (
        <InputLabel
          id={field}
          sx={{
            transform:
              size === 'small' ? 'translate(14px, 9px) scale(1)' : 'translate(14px, 16px) scale(1)',
            '&.MuiInputLabel-shrink': {
              transform: 'translate(14px, -6px) scale(0.75)'
            }
          }}
        >
          {label}
        </InputLabel>
      )}
      <Select
        sx={{
          ...sx,
          '& .MuiInputBase-input.Mui-disabled': {
            WebkitTextFillColor: '#000000'
          }
        }}
        MenuProps={{
          PaperProps: {
            style: {
              maxHeight: '300px'
            },
            sx: {
              '& .MuiList-root': {
                padding: 0
              },
              '& .MuiMenuItem-root': {
                whiteSpace: 'normal',
                wordBreak: 'break-word'
              }
            }
          }
        }}
        disabled={disabled}
        labelId={(!values[field] || (Array.isArray(values[field]) && values[field].length === 0)) ? field : undefined}
        id={field}
        value={values[field]}
        label={(!values[field] || (Array.isArray(values[field]) && values[field].length === 0)) ? label : undefined}
        onChange={(e) => {
          setFieldValue(field, e.target.value)
          if (onChange) {
            onChange(e as unknown as React.ChangeEvent<HTMLInputElement>)
          }
        }}
        renderValue={(selected) => renderValue(selected as string)}
        error={touched[field] && Boolean(errors[field])}
        size={size}
        multiple={multiple}
      >
        {Object.entries(options).map(([key, text]) => (
          <MenuItem key={key} value={key}>
            {text}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}

export default observer(FormSelect)
