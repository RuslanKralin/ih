import { useMemo } from 'react'
import { observer } from 'mobx-react-lite'
import { Box, Paper, TableContainer, Typography } from '@mui/material'

import { CommonTable } from 'shared/ui'

import { StudentModel, getColumns, getColumnsForAllSemestrs } from '../../model'
import { Semester } from 'shared/types'

function Schedule() {
  const columns = useMemo(() => getColumns(), [])
  const columnsAllSemestrs = useMemo(() => getColumnsForAllSemestrs(), [])

  // Получаем ID семестров, в которые зачислен студент
  const enrolledSemesterIds = useMemo(() => {
    return StudentModel.all_semestrs
      .filter((semester) => StudentModel.isStudentInSemester(semester.id))
      .map((semester) => semester.id)
  }, [StudentModel.all_semestrs, StudentModel.semesters])

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* выбрать семестр */}
      <Paper
        elevation={8}
        sx={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}
      >
        <Typography
          sx={{ display: 'flex', justifyContent: 'center', mb: '1rem', fontSize: '1.5rem' }}
        >
          Выбрать группу
        </Typography>
        <Box>
          <TableContainer component={Box} sx={{ resize: 'block', height: 'fit-content' }}>
            <CommonTable
              rowDoubleClick={(row) =>
                StudentModel.isEdit
                  ? StudentModel.isStudentInSemester(row.id)
                    ? StudentModel.deleteStudent(row.id)
                    : StudentModel.addStudent(row.id)
                  : undefined
              }
              data={
                StudentModel.level
                  ? StudentModel.all_semestrs.filter(
                      (i: Semester) =>
                        i.is_active &&
                        i.level_knowledge?.short_name === StudentModel.level?.short_name
                    )
                  : StudentModel.all_semestrs.filter((i: Semester) => i.is_active)
              }
              columns={columnsAllSemestrs}
              isLoading={StudentModel.tableLoading.has}
              selectedIds={enrolledSemesterIds} // Передаем ID семестров для подсветки
            />
          </TableContainer>
        </Box>
      </Paper>
      {/* реальное расписание */}
      {/* <Paper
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
          data={StudentModel.semesters}
          isLoading={StudentModel.loading.has}
        />
      </Paper> */}
    </Box>
  )
}

export default observer(Schedule)
