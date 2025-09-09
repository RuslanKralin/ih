import { useEffect, useMemo, useState, useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Box, Paper, TableContainer, Typography } from '@mui/material'

import { PageHeader } from 'widgets'
import { ROUTES } from 'shared/consts'
import { CommonPagination } from 'shared/ui'
import { CommonTable } from 'shared/ui/CommonTable'
import { getSearchParamsObj } from 'shared/helpers'
import { Semester } from 'shared/types'

import { getColumnsForAllSemestrs, getColumnsForSingleSemestr, MainModel } from './model'
import { SemestersFilters, StudentsFilters } from './ui'

function Main() {
  const [indexActiveFilter, setIndexActiveFilter] = useState(0)

  const handleSetIndexActiveFilter = useCallback((index: number) => {
    setIndexActiveFilter(index)
  }, [])

  const [searchParams] = useSearchParams()

  const navigate = useNavigate()

  useEffect(() => {
    MainModel.debounceGet(getSearchParamsObj(searchParams))

    return () => {
      MainModel.clear()
    }
  }, [searchParams])

  const columnsSingleSemestr = useMemo(() => getColumnsForSingleSemestr(navigate), [navigate])
  const columnsAllSemestrs = useMemo(() => getColumnsForAllSemestrs(), [])

  return (
    <Box onClick={() => handleSetIndexActiveFilter(0)}>
      <PageHeader
        pageName="Главная"
        breadcrumbs={[{ text: 'Главная страница', to: ROUTES.DEFAULT }]}
      />
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
        <Box>
          <Box
            onClick={(e) => e.stopPropagation()}
            sx={{
              overflowX: 'auto',
              display: 'flex',
              justifyContent: 'space-between',
              gap: '2rem',
              mb: '1rem'
            }}
          >
            {MainModel.students && MainModel.students.length > 0 && (
              <StudentsFilters
                indexActiveFilter={indexActiveFilter}
                setIndexActiveFilter={handleSetIndexActiveFilter}
              />
            )}
          </Box>
          {MainModel.semester?.name && (
            <Paper elevation={8} sx={{ backgroundColor: '#43C6B7' }}>
              <Typography
                variant="h5"
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  mb: '0.5rem',
                  color: ({ palette }) => palette.text.primary,
                  '@media (max-width: 550px)': {
                    fontSize: '1rem'
                  }
                }}
              >
                Группа:
                <span
                  style={{ color: '#212636', padding: '0 0.5rem', fontWeight: 'bold' }}
                >{`${MainModel.semesters.find((semester)=> semester.id === MainModel.semester?.id)?.group_name}`}</span>
                по адресу:
                <span style={{ color: '#212636', padding: '0 0.5rem', fontWeight: 'bold' }}>
                  {`${MainModel.semester?.office?.address || 'Не указан'}`}
                </span>
              </Typography>
            </Paper>
          )}
          <TableContainer
            component={Paper}
            elevation={12}
            sx={{
              resize: 'block',
              height: 'fit-content'
            }}
          >
            <CommonTable
              data={MainModel.filteredStudents}
              columns={columnsSingleSemestr}
              emptyText="Пустая группа ( или не выбрана )"
              isLoading={MainModel.loading.has}
            />
          </TableContainer>
        </Box>
        <Box>
          <Box
            onClick={(e) => e.stopPropagation()}
            sx={{
              overflowX: 'auto',
              mb: '1rem'
            }}
          >
            <SemestersFilters
              indexActiveFilter={indexActiveFilter}
              setIndexActiveFilter={handleSetIndexActiveFilter}
              teachersData={MainModel.teachers}
              officesData={MainModel.offices}
            />
          </Box>
          <Paper elevation={8} sx={{ backgroundColor: '#43C6B7' }}>
            <Typography
              variant="h5"
              sx={{
                display: 'flex',
                justifyContent: 'center',
                mb: '0.5rem',
                color: ({ palette }) => palette.text.primary
              }}
            >
              Таблица всех групп
            </Typography>
          </Paper>
          <TableContainer
            component={Paper}
            sx={{ resize: 'block', height: 'fit-content' }}
            elevation={12}
          >
            <CommonTable
              data={MainModel.semesters}
              columns={columnsAllSemestrs}
              isLoading={MainModel.loading.has}
              rowClick={(row) => MainModel.getSemester(row.id)}
            />
          </TableContainer>
          <CommonPagination paginationModel={MainModel.pagination} />
        </Box>
      </Box>
    </Box>
  )
}

export default observer(Main)
