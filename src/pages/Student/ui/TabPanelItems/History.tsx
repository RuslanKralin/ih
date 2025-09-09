import { useMemo } from 'react'
import { observer } from 'mobx-react-lite'
import { Box, Paper, TableContainer } from '@mui/material'

import { CommonTable } from 'shared/ui'
import { getHistotyColums } from 'pages/Student/model/columns'

import { StudentModel, getColumns } from '../../model'
import { useNavigate } from 'react-router-dom'

function History() {
  const navigate = useNavigate()
  const columns = useMemo(() => getColumns(), [])
  const histotyColums = useMemo(() => getHistotyColums(navigate), [])

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <Paper
        elevation={8}
        sx={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}
      >
        <Box>
          <TableContainer component={Box} sx={{ resize: 'block', height: 'fit-content' }}>
            <CommonTable
              data={StudentModel.studenthistory.semester}
              columns={histotyColums}
              isLoading={false}
            />
          </TableContainer>
        </Box>
      </Paper>
    </Box>
  )
}

export default observer(History)
