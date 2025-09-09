import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { observer } from 'mobx-react-lite'
import { Box, Button, Paper, TableContainer } from '@mui/material'
import { useSearchParams } from 'react-router-dom'

import { PageHeader } from 'widgets'
import { ROUTES } from 'shared/consts'
import { getSearchParamsObj } from 'shared/helpers'
import { CommonPagination, CommonTable } from 'shared/ui'

import { TeachersModel, getColumns } from './model'
import { Filters } from './ui'

function Teachers() {
  const [indexActiveFilter, setIndexActiveFilter] = useState(0)

  const handleSetIndexActiveFilter = useCallback((index: number) => {
    setIndexActiveFilter(index)
  }, [])

  const navigate = useNavigate()

  const [searchParams] = useSearchParams()

  const columns = useMemo(() => getColumns(navigate), [navigate])

  useEffect(() => {
    TeachersModel.debounceGet(getSearchParamsObj(searchParams))

    return () => {
      TeachersModel.clear()
    }
  }, [searchParams])

  return (
    <Box onClick={() => setIndexActiveFilter(0)}>
      <PageHeader
        pageName="Преподаватели"
        breadcrumbs={[{ text: 'Главная страница', to: ROUTES.DEFAULT }]}
      >
        <Button
          onClick={() => navigate(ROUTES.NEW_TEACHER)}
          variant="contained"
          sx={{ width: 'auto', height: '2rem' }}
        >
          Создать преподователя
        </Button>
      </PageHeader>
      <Box
        onClick={(e) => e.stopPropagation()}
        sx={{
          overflowX: 'auto',
          mb: '1rem'
        }}
      >
        <Filters
          indexActiveFilter={indexActiveFilter}
          setIndexActiveFilter={handleSetIndexActiveFilter}
        />
      </Box>

      <TableContainer component={Paper} sx={{ maxHeight: '100%' }} elevation={12}>
        <CommonTable
          columns={columns}
          data={TeachersModel.teachers}
          isLoading={TeachersModel.loading.has}
        />
      </TableContainer>
      <CommonPagination paginationModel={TeachersModel.pagination} />
    </Box>
  )
}

export default observer(Teachers)
