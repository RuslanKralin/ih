import { useFormikContext, FormikValues } from 'formik'
import { observer } from 'mobx-react-lite'
import { Box, Paper, Stack } from '@mui/material'
import { useEffect } from 'react'

import { FormInput, FormSelect } from 'shared/ui'

import { StudentModel } from '../../model'

function CurrentCourse() {
  const { values }: { values: FormikValues } = useFormikContext()

  useEffect(() => {
    if (values.level) {
      StudentModel.setLevel(Number(values.level))
    }
  }, [values.level])
  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Paper
          elevation={8}
          sx={{ display: 'flex', justifyContent: 'space-between', padding: '2rem' }}
        >
          <Stack sx={{ width: '46%' }} spacing={2}>
            <FormSelect
              field="is_active"
              label="Статус"
              options={{ true: 'Активный', false: 'Неактивный' }}
              disabled={!StudentModel.isEdit}
              size="small"
            />
            <FormSelect
              field="level"
              options={StudentModel.all_levels.reduce(
                (acc, item) => ({
                  ...acc,
                  [item.id]: item.description
                }),
                {}
              )}
              label="Уровень"
              disabled={!StudentModel.isEdit}
              size="small"
            />
          </Stack>
          <Stack sx={{ width: '46%' }} spacing={2}>
            <FormSelect
              field="semester"
              label="Семестр"
              options={StudentModel.all_semestrs.reduce(
                (acc, item) => ({
                  ...acc,
                  [item.id]: item.name
                }),
                {}
              )}
              size="small"
              disabled={!StudentModel.isEdit}
            />
          </Stack>
        </Paper>
      </Box>
    </>
  )
}

export default observer(CurrentCourse)
