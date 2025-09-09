import { useMemo } from 'react'
import { useFormikContext } from 'formik'
import { observer } from 'mobx-react-lite'
import { Box, Paper, Typography } from '@mui/material'

import { CommonTable } from 'shared/ui'
import { getColumns } from 'pages/Teacher/model/columns'
import { TeacherModel } from 'pages/Teacher/model'

function Schedule() {
  const { values } = useFormikContext()
  const columns = useMemo(() => getColumns(), [])

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Выбрать семестр
      <Paper
        elevation={8}
        sx={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}
      >
        <Typography
          sx={{ display: 'flex', justifyContent: 'center', mb: '1rem', fontSize: '1.5rem' }}
        >
          Выбрать семестр
        </Typography>
        <Box>
          <TableContainer component={Box} sx={{ resize: 'block', height: 'fit-content' }}>
            <CommonTable
              data={TeacherModel.all_semestrs}
              columns={columnsAllSemestrs}
              isLoading={false}
              // rowClick={(row) => MainModel.getSemester(row.id)}
            />
          </TableContainer>
        </Box>
      </Paper> */}
      {/* реальное расписание */}
      {TeacherModel.semesters.length ? (
        <Paper
          elevation={8}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            padding: '2rem',
            overflow: 'auto'
          }}
        >
          <Typography
            sx={{ display: 'flex', justifyContent: 'center', mb: '1rem', fontSize: '1.5rem' }}
          >
            Расписание
          </Typography>

          <CommonTable
            columns={columns}
            data={TeacherModel.semesters}
            isLoading={TeacherModel.loading.has}
          />
        </Paper>
      ) : (
        <Typography
          sx={{
            display: 'flex',
            justifyContent: 'center',
            color: ({ palette }) => palette.error.light
          }}
        >
          У этого перподователя нет групп
        </Typography>
      )}
    </Box>
  )
}

export default observer(Schedule)
