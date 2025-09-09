import { observer } from 'mobx-react-lite'
import { useFormikContext } from 'formik'
import { Box, Chip, SxProps, TextField, TextFieldVariants } from '@mui/material'
import { useEffect, useRef } from 'react'

interface Props {
  sx?: SxProps
  field: string
  label?: string
  type?: string
  size?: 'medium' | 'small'
  multiline?: boolean
  rows?: number
  icon?: JSX.Element
  isEditable?: boolean
  isEditActive?: boolean
  variant?: TextFieldVariants | undefined
  focused?: boolean
  isBorder?: boolean | undefined
  placeholder?: string
}

const TimeInput = ({
  field,
  label,
  size = 'medium',
  type,
  multiline = false,
  rows = 0,
  isEditActive = true,
  variant,
  focused,
  isBorder,
  placeholder
}: Props) => {
  const { touched, values, errors, setFieldValue } = useFormikContext<{
    [key: string]: string
  }>()

  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditActive && inputRef.current && focused) {
      inputRef.current.focus()
    }
  }, [isEditActive])

  const handleTimeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    let inputValue = event.target.value.replace(/[^0-9]/g, '')

    if (inputValue.length > 0 && !['0', '1', '2'].includes(inputValue[0])) {
      inputValue = inputValue.slice(1)
    }
    if (
      inputValue.length > 1 &&
      inputValue[0] === '2' &&
      !['0', '1', '2', '3'].includes(inputValue[1])
    ) {
      inputValue = inputValue.slice(0, 1)
    }
    if (inputValue.length > 2) {
      inputValue = inputValue.slice(0, 2) + ':' + inputValue.slice(2)
    }

    if (inputValue.length > 3 && inputValue[3] > '5') {
      inputValue = inputValue.slice(0, 3) + inputValue.slice(5)
    }
    if (inputValue.length > 5) {
      inputValue = inputValue.slice(0, 5) + '-' + inputValue.slice(5)
    }

    if (inputValue.length > 6 && inputValue[6] > '2') {
      inputValue = inputValue.slice(0, 6) + inputValue.slice(7)
    }
    if (inputValue.length > 7 && inputValue[6] === '2' && inputValue[7] > '3') {
      inputValue = inputValue.slice(0, 7) + inputValue.slice(8)
    }

    if (inputValue.length > 8) {
      inputValue = inputValue.slice(0, 8) + ':' + inputValue.slice(8)
    }

    if (inputValue.length > 9 && inputValue[9] > '5') {
      inputValue = inputValue.slice(0, 9) + inputValue.slice(10)
    }

    inputValue = inputValue.slice(0, 11)
    setFieldValue(field, inputValue)
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 1,
        width: '100%'
      }}
    >
      <TextField
        slotProps={
          isBorder
            ? {
                input: {
                  disableUnderline: true
                }
              }
            : undefined
        }
        variant={variant}
        disabled={!isEditActive}
        sx={{
          '& .MuiInputBase-input.Mui-disabled': {
            WebkitTextFillColor: '#000000'
          }
        }}
        fullWidth
        id={field}
        size={size}
        name={field}
        label={label}
        type={type}
        value={values[field]}
        onChange={handleTimeChange}
        error={touched[field] && Boolean(errors[field])}
        helperText={touched[field] && errors[field]}
        multiline={multiline}
        rows={rows}
        inputRef={inputRef}
      />

      {placeholder && (
        <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
          <Chip label={placeholder} />
        </Box>
      )}
    </Box>
  )
}

export default observer(TimeInput)
