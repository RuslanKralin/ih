import { FormControlLabel } from '@mui/material'
import { default as MuiCheckbox } from '@mui/material/Checkbox'

import { useFormikContext } from 'formik'
import { observer } from 'mobx-react-lite'

interface Props {
  field: string
  label: string
  size?: 'medium' | 'small'
  disabled?: boolean
}

function FormCheckbox({ label, field, size = 'medium', disabled, ...props }: Props) {
  const { values, setFieldValue } = useFormikContext<any>()

  return (
    <FormControlLabel
      sx={{
        '& .MuiFormControlLabel-label.Mui-disabled': {
          WebkitTextFillColor: '#000000'
        }
      }}
      {...props}
      control={
        <MuiCheckbox
          disabled={disabled}
          size="medium"
          checked={values[field]}
          onChange={() => setFieldValue(field, !values[field])}
          sx={{
            '&.Mui-checked': {
              color: ({ palette }) => palette.primary.light
            }
          }}
        />
      }
      label={label}
    />
  )
}

export default observer(FormCheckbox)
