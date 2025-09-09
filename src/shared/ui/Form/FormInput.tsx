import { observer } from 'mobx-react-lite'
import { useFormikContext } from 'formik'
import { SxProps, TextField, TextFieldVariants } from '@mui/material'
import { RefObject, useEffect, useRef, ChangeEvent } from 'react'

interface Props {
  sx?: SxProps
  field: string
  label?: string
  type?: string
  size?: 'medium' | 'small'
  multiline?: boolean
  rows?: number // Минимальное количество строк
  maxRows?: number // Максимальное количество строк (необязательно)
  icon?: JSX.Element
  isEditable?: boolean
  isEditActive?: boolean
  variant?: TextFieldVariants | undefined
  focused?: boolean
  isBorder?: boolean | undefined
  onChange?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

const FormInput = ({
  field,
  label,
  size = 'medium',
  type,
  multiline = false,
  rows = 1, // Установите минимальное количество строк по умолчанию
  maxRows, // Опционально: максимальное количество строк
  isEditActive = true,
  variant,
  focused,
  isBorder,
  onChange,
  sx
}: Props) => {
  const { touched, values, errors, handleChange } = useFormikContext<{
    [key: string]: string
  }>()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditActive && inputRef.current && focused) {
      inputRef.current.focus()
    }
  }, [isEditActive])

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    handleChange(e)
    if (onChange) {
      onChange(e)
    }
  }

  return (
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
        },
        '& textarea': {
          wordWrap: 'break-word' // Добавляем перенос слов
        },
        ...sx
      }}
      fullWidth
      id={field}
      size={size}
      name={field}
      label={label}
      type={type}
      value={values[field]}
      onChange={handleInputChange}
      error={touched[field] && Boolean(errors[field])}
      helperText={touched[field] && errors[field]}
      multiline={multiline} // Включаем многострочный режим
      minRows={rows} // Минимальное количество строк
      maxRows={maxRows || 5} // Максимальное количество строк (по умолчанию 5)
      inputRef={inputRef}
    />
  )
}

export default observer(FormInput)
