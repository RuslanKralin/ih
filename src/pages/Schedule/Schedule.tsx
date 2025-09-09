import { useEffect, useMemo, useState, useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  Box,
  Paper,
  Typography,
  Chip,
  Table,
  TableCell,
  TableRow,
  TableFooter,
  Button,
  Menu,
  MenuItem
} from '@mui/material'

import { PageHeader } from 'widgets'
import { ROUTES } from 'shared/consts'
import { CommonPagination } from 'shared/ui'
import { getSearchParamsObj } from 'shared/helpers'
import CommonTable from 'shared/ui/CommonTable/CommonTable'

import { getColumnsForAllSemestrs, ScheduleModel } from './model'
import { GoArrowDown } from 'react-icons/go'

function Schedule() {
  const [indexActiveFilter, setIndexActiveFilter] = useState(0)
  const [openActions, setOpenActions] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = useCallback((event: any) => {
    setAnchorEl(event.currentTarget)
    setOpenActions(true)
  }, [])

  const handleClose = useCallback(() => {
    setAnchorEl(null)
    setOpenActions(false)
  }, [])

  const handleSetIndexActiveFilter = useCallback((index: number) => {
    setIndexActiveFilter(index)
  }, [])

  const [searchParams] = useSearchParams()

  useEffect(() => {
    ScheduleModel.debounceGet(getSearchParamsObj(searchParams))

    return () => {
      ScheduleModel.clear()
    }
  }, [searchParams])

  const columnsAllSemestrs = useMemo(() => getColumnsForAllSemestrs(), [])

  return (
    <Box onClick={() => handleSetIndexActiveFilter(0)}>
      <PageHeader
        pageName="Расписание"
        breadcrumbs={[{ text: 'Главная страница', to: ROUTES.DEFAULT }]}
      />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
        <Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              opacity: ScheduleModel.selectSchedule.length === 0 ? 0 : 1
            }}
          >
            <Button
              onClick={handleClick}
              variant="contained"
              color="info"
              sx={{
                height: 'fit-content'
              }}
              endIcon={<GoArrowDown />}
            >
              Действия с выбранными ({ScheduleModel.selectSchedule.length})
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={openActions}
              onClose={handleClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right'
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right'
              }}
              sx={{ mt: 6.8, ml: 18 }}
            >
              <MenuItem
                sx={{
                  ':hover': {
                    backgroundColor: 'rgba(55, 65, 81, 0.12)'
                  }
                }}
                onClick={() => {
                  ScheduleModel.selectSchedule.forEach((id) => ScheduleModel.upGrade(id))
                  handleClose()
                }}
              >
                Перевести группы на следующий уровень
              </MenuItem>
            </Menu>
            <Chip
              label={`В выбранных группах: ${ScheduleModel.studentsCount} студент-ов`}
              variant="outlined"
              sx={{ width: 'auto' }}
            />
          </Box>

          <Box
            onClick={(e) => e.stopPropagation()}
            sx={{
              overflowX: 'auto',
              display: 'flex',
              justifyContent: 'space-between',
              gap: '2rem',
              mb: '1rem'
            }}
          ></Box>
          <Paper sx={{ resize: 'block', height: 'fit-content' }} elevation={12}>
            <CommonTable
              data={ScheduleModel.semesters}
              columns={columnsAllSemestrs}
              isLoading={ScheduleModel.loading.has}
              emptyText="Данных нет"
              footerContent={
                <TableRow>
                  <TableCell sx={{ borderBottom: 'none', textAlign: 'left' }}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      Итого:
                    </Typography>
                  </TableCell>
                  {/* Пустые ячейки для колонок между "Итого" и суммирующими цифрами */}
                  <TableCell sx={{ borderBottom: 'none' }} /> {/* Семестр */}
                  <TableCell sx={{ borderBottom: 'none' }} /> {/* Начало */}
                  <TableCell sx={{ borderBottom: 'none' }} /> {/* Конец */}
                  <TableCell sx={{ borderBottom: 'none' }} /> {/* Филиал */}
                  <TableCell sx={{ borderBottom: 'none' }} /> {/* Филиал */}
                  {/* Суммирующие цифры */}
                  <TableCell sx={{ borderBottom: 'none', textAlign: 'center', width: '80px' }}>
                    <Typography variant="h6" color="primary" align="center">
                      {ScheduleModel.totalStudents}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ borderBottom: 'none', textAlign: 'center', width: '80px' }}>
                    <Typography variant="h6" color="primary" align="center">
                      {ScheduleModel.totalMaxStudents}
                    </Typography>
                  </TableCell>
                  {/* Пустые ячейки для остальных колонок */}
                  {columnsAllSemestrs.slice(8).map((column) => {
                    if ('children' in column && column.children && column.children.length > 0) {
                      return (
                        <TableCell
                          key={column.key}
                          colSpan={(column as any).children.length}
                          sx={{ borderBottom: 'none' }}
                        />
                      )
                    }
                  })}
                </TableRow>
              }
            />
          </Paper>

          <CommonPagination paginationModel={ScheduleModel.pagination} />
        </Box>
      </Box>
    </Box>
  )
}

export default observer(Schedule)
