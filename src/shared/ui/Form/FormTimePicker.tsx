import { useFormikContext } from 'formik'
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers'
import { FormControl, FormHelperText } from '@mui/material'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'

import { formFieldErrorStyles } from './errorStyles'

interface Props {
  label: string
  field: string
  disabled?: boolean
  disableFuture?: boolean
}

function FormTimePicker({ label, field, disabled = false, disableFuture }: Props) {
  const { touched, values, errors, setFieldValue } = useFormikContext<{
    [key: string]: any
  }>()

  const hasError = touched[field] && Boolean(errors[field])

  // Convert seconds to milliseconds for the DatePicker
  const millisecondsValue = values[field] ? dayjs(values[field] * 1000) : null

  return (
    <FormControl fullWidth error={hasError} sx={hasError ? formFieldErrorStyles : {}}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          sx={{
            '& .MuiInputBase-input.Mui-disabled': {
              WebkitTextFillColor: '#000000'
            }
          }}
          disableFuture={disableFuture}
          disabled={disabled}
          label={label}
          format="D/M/YYYY"
          value={millisecondsValue}
          onChange={(e) => {
            // Convert milliseconds back to seconds when saving to form
            const secondsValue = e ? Math.floor(e.valueOf() / 1000) : null
            setFieldValue(field, secondsValue)
          }}
          slotProps={{ field: { shouldRespectLeadingZeros: true }, textField: { size: 'small' } }}
        />
      </LocalizationProvider>
      {touched[field] && errors[field] && <FormHelperText>{String(errors[field])}</FormHelperText>}
    </FormControl>
  )
}

export default FormTimePicker
