import { observer } from 'mobx-react-lite'
import { useMemo, useEffect } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  IconButton,
  Chip
} from '@mui/material'

import { CiEdit } from 'react-icons/ci'
import { MdCheckCircleOutline, MdDeleteOutline } from 'react-icons/md'
import { MdOutlineCancel } from 'react-icons/md'

import { Student } from 'shared/types'
import { formatDateFromSeconds } from 'shared/helpers'
import { GradebookModel } from 'pages/Gradebook/model'
import { FormInput } from 'shared/ui'

function GradebookTable() {
  const dateStart = useMemo(() => {
    return formatDateFromSeconds(GradebookModel.semester?.date_start || 0)
  }, [GradebookModel.semester])

  const dateTo = useMemo(() => {
    return formatDateFromSeconds(GradebookModel.semester?.date_to || 0)
  }, [GradebookModel.semester])

  // Группируем даты по неделям
  const datesByWeek = useMemo(() => {
    if (!GradebookModel.gradebooks?.dates) return {}

    const result: Record<number, number[]> = {}

    // Сортируем даты в хронологическом порядке
    const sortedDates = [...(GradebookModel.gradebooks.dates || [])].sort((a, b) => a - b)

    // Распределяем даты по 4 в каждую неделю
    let weekNumber = 1

    for (let i = 0; i < sortedDates.length; i++) {
      if (!result[weekNumber]) {
        result[weekNumber] = []
      }

      result[weekNumber].push(sortedDates[i])

      // Если в текущей неделе уже 4 даты, переходим к следующей неделе
      if (result[weekNumber].length === 4) {
        weekNumber++
      }
    }

    return result
  }, [GradebookModel.gradebooks])

  // Определяем, какие недели имеют данные
  const weeksWithData = useMemo(() => {
    return Object.keys(datesByWeek).map((week) => parseInt(week))
  }, [datesByWeek])

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer>
        <Table
          stickyHeader
          aria-label="sticky table"
          sx={{
            overflow: 'hidden',
            borderCollapse: 'collapse',
            '& .MuiTableCell-root': {
              border: '1px solid #dfe4eb !important'
            },
            '& .MuiTableRow-root': {
              border: '1px solid #dfe4eb !important'
            }
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell
                align="center"
                sx={{
                  p: 0.3,
                  fontWeight: 'bold',
                  border: '1px solid #dfe4eb',
                  borderCollapse: 'collapse'
                }}
              >
                {GradebookModel.semester?.name}
              </TableCell>

              {weeksWithData.map((weekNumber: number) => (
                <TableCell
                  key={`week-${weekNumber}`}
                  align="center"
                  colSpan={datesByWeek[weekNumber]?.length || 4} // Количество колонок равно количеству дат в неделе
                  sx={{ p: 0.3, fontWeight: 'bold', border: '1px solid #dfe4eb' }}
                >
                  {`Week ${weekNumber}`}
                </TableCell>
              ))}

              <TableCell
                align="center"
                colSpan={5}
                sx={{ p: 0.3, fontWeight: 'bold', border: '1px solid #dfe4eb' }}
              >
                Тест
                {GradebookModel.isEdit && (
                  <IconButton
                    onClick={() => GradebookModel.saveGraduations()}
                    color="success"
                    sx={{ ml: 1 }}
                  >
                    <MdCheckCircleOutline size={24} />
                  </IconButton>
                )}
              </TableCell>
            </TableRow>
            <TableRow sx={{ height: '4rem', border: '1px solid #dfe4eb' }}>
              <TableCell
                width="270px"
                sx={{
                  p: 0,
                  border: '1px solid #dfe4eb'
                }}
                align="center"
              >
                {/* <Chip label={`${dateStart} — ${dateTo}`} /> */}
                {/* <Chip label={`${dateStart} — ${dateTo}`} /> */}
                {/* <FormInput field="name" /> */}
                {GradebookModel.isEdit ? (
                  <TextField
                    value={GradebookModel.semester?.name}
                    onChange={(e) => GradebookModel.setSemesterName(e.target.value)}
                  />
                ) : (
                  GradebookModel.semester?.name
                )}
              </TableCell>
              {weeksWithData.map((weekNumber: number) => {
                const datesForWeek = datesByWeek[weekNumber] || []

                return datesForWeek.map((date: number) => (
                  <TableCell
                    sx={{
                      p: 0.3,
                      writingMode: 'sideways-lr',
                      border: '1px solid #dfe4eb'
                    }}
                    key={`date-${weekNumber}-${date}`}
                    align="center"
                  >
                    {date !== 0 ? formatDateFromSeconds(date) : ''}
                  </TableCell>
                ))
              })}

              <TableCell
                sx={{
                  p: 0.3,
                  border: '1px solid #dfe4eb'
                }}
                align="center"
              >
                %
              </TableCell>
              <TableCell
                sx={{
                  p: 0.3,
                  border: '1px solid #dfe4eb'
                }}
                align="center"
              >
                C
              </TableCell>
              <TableCell
                sx={{
                  p: 0.3,
                  border: '1px solid #dfe4eb'
                }}
                align="center"
              >
                W
              </TableCell>
              <TableCell
                sx={{
                  p: 0.3,
                  border: '1px solid #dfe4eb'
                }}
                align="center"
              >
                Next level/ certif.
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody
            sx={{
              border: '1px solid #dfe4eb'
            }}
          >
            {GradebookModel.semester?.students
              .slice()
              .reverse()
              .map((student: Student) => (
                <TableRow
                  key={student.id}
                  sx={{
                    border: '1px solid #dfe4eb'
                  }}
                >
                  <TableCell
                    sx={{
                      border: '1px solid #dfe4eb'
                    }}
                  >{`${student.surname_ru} ${student.name_ru}`}</TableCell>
                  {weeksWithData.map((weekNumber: number) => {
                    const datesForWeek = datesByWeek[weekNumber] || []

                    return datesForWeek.map((date: number) => {
                      const gradebook = GradebookModel.gradebooks[student.id].find(
                        (g: any) => g && g.date === date
                      )

                      return (
                        <TableCell
                          sx={{
                            p: 0,
                            fontSize: '1rem',
                            border: '1px solid #dfe4eb'
                          }}
                          key={date}
                          align="center"
                        >
                          {GradebookModel.isEdit && (
                            <TextField
                              value={
                                GradebookModel.getEditGradebook(student.id, date)?.status || ''
                              }
                              sx={{ width: '2.5rem' }}
                              variant="outlined"
                              onChange={(e) => {
                                GradebookModel.updateEditGradebookStatus(
                                  student.id,
                                  e.target.value,
                                  date
                                )
                              }}
                            />
                          )}

                          {!GradebookModel.isEdit && gradebook?.status}
                        </TableCell>
                      )
                    })
                  })}

                  <TableCell
                    sx={{
                      p: 0.3,
                      border: '1px solid #dfe4eb',
                      verticalAlign: 'middle'
                    }}
                    align="center"
                  >
                    {GradebookModel.isEdit ? (
                      <TextField
                        value={
                          GradebookModel.editGraduations.find((g) => g.student === student.id)
                            ?.persent || ''
                        }
                        sx={{ width: '3rem' }}
                        variant="outlined"
                        onChange={(e) => {
                          GradebookModel.updateGraduation(student.id, 'persent', e.target.value)
                        }}
                      />
                    ) : (
                      GradebookModel.graduations.find((g) => g.student === student.id)?.persent ||
                      ''
                    )}
                  </TableCell>
                  <TableCell
                    sx={{
                      p: 0.3,
                      border: '1px solid #dfe4eb',
                      verticalAlign: 'middle'
                    }}
                    align="center"
                  >
                    {GradebookModel.isEdit ? (
                      <TextField
                        value={
                          GradebookModel.editGraduations.find((g) => g.student === student.id)?.s ||
                          ''
                        }
                        sx={{ width: '3rem' }}
                        variant="outlined"
                        onChange={(e) => {
                          GradebookModel.updateGraduation(student.id, 's', e.target.value)
                        }}
                      />
                    ) : (
                      GradebookModel.graduations.find((g) => g.student === student.id)?.s || ''
                    )}
                  </TableCell>
                  <TableCell
                    sx={{
                      p: 0.3,
                      border: '1px solid #dfe4eb',
                      verticalAlign: 'middle'
                    }}
                    align="center"
                  >
                    {GradebookModel.isEdit ? (
                      <TextField
                        value={
                          GradebookModel.editGraduations.find((g) => g.student === student.id)?.w ||
                          ''
                        }
                        sx={{ width: '3rem' }}
                        variant="outlined"
                        onChange={(e) => {
                          GradebookModel.updateGraduation(student.id, 'w', e.target.value)
                        }}
                      />
                    ) : (
                      GradebookModel.graduations.find((g) => g.student === student.id)?.w || ''
                    )}
                  </TableCell>
                  <TableCell
                    sx={{
                      p: 0.3,
                      border: '1px solid #dfe4eb',
                      verticalAlign: 'middle'
                    }}
                    align="center"
                  >
                    {GradebookModel.isEdit ? (
                      <TextField
                        value={
                          GradebookModel.editGraduations.find((g) => g.student === student.id)
                            ?.certification || ''
                        }
                        sx={{ width: '5rem' }}
                        variant="outlined"
                        onChange={(e) => {
                          GradebookModel.updateGraduation(
                            student.id,
                            'certification',
                            e.target.value
                          )
                        }}
                      />
                    ) : (
                      GradebookModel.graduations.find((g) => g.student === student.id)
                        ?.certification || ''
                    )}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  )
}

export default observer(GradebookTable)
