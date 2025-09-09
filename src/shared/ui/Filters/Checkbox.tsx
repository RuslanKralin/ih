import { observer } from 'mobx-react-lite'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Checkbox, FormControlLabel, FormGroup } from '@mui/material'

type Props = {
  label?: string
  name: string
  title?: string
  defaultChecked: boolean
  type: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

function CheckboxFilter({ label, name, defaultChecked, onChange }: Props) {
  let [searchParams, setSearchParams] = useSearchParams()
  const [checked, setChecked] = useState(defaultChecked)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(!checked)

    if (onChange) {
      onChange(e)
    } else {
      setSearchParams((prev) => {
        const newParams = new URLSearchParams(prev)
        newParams.set(name, String(!checked))
        return newParams
      })
    }
  }

  useEffect(() => {
    setSearchParams((searchParams) => {
      searchParams.set(name, String(checked))
      return searchParams
    })
  }, [checked])

  return (
    <FormGroup row>
      <FormControlLabel
        control={<Checkbox defaultChecked={defaultChecked} />}
        label={label}
        onChange={(e: any) => handleChange(e)}
      />
    </FormGroup>
  )
}

export default observer(CheckboxFilter)
