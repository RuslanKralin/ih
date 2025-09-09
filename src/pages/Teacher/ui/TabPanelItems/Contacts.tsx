import { observer } from 'mobx-react-lite'
import { Box, Paper, Stack } from '@mui/material'

import { FormInput } from 'shared/ui'
import { TeacherModel } from 'pages/Teacher/model'

function Contacts() {
  return (
    <>
      <Box>
        <Paper
          elevation={8}
          sx={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: '2rem' }}>
            <FormInput
              field="phone"
              isEditActive={TeacherModel.isEdit}
              label="Номер телефона"
              size="small"
            />

            <FormInput
              field="email"
              isEditActive={TeacherModel.isEdit}
              label="Email"
              size="small"
            />
          </Box>
        </Paper>
      </Box>
    </>
  )
}

export default observer(Contacts)
