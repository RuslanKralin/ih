import { useCallback, useEffect, useMemo, useState } from 'react'
import { generatePath, useNavigate, useSearchParams } from 'react-router-dom'
import { Box, Paper, TableContainer } from '@mui/material'
import { observer } from 'mobx-react-lite'

import { ROUTES } from 'shared/consts'
import { CommonPagination, CommonTable } from 'shared/ui'
import { getSearchParamsObj } from 'shared/helpers'
import { PageHeader } from 'widgets'

import { GradebooksModel, getColumns } from './model'
import { Filters } from './ui'

function Gradebooks() {
  const navigate = useNavigate()

  const [searchParams] = useSearchParams()
  const [indexActiveFilter, setIndexActiveFilter] = useState(0)

  const handleSetIndexActiveFilter = useCallback((index: number) => {
    setIndexActiveFilter(index)
  }, [])

  const columns = useMemo(() => getColumns(navigate), [navigate])
  useEffect(() => {
    GradebooksModel.debounceGet(getSearchParamsObj(searchParams))

    return () => {
      GradebooksModel.clear()
    }
  }, [searchParams])
  return (
    <Box onClick={() => handleSetIndexActiveFilter(0)}>
      <PageHeader
        pageName="Журналы"
        breadcrumbs={[{ text: 'Главная страница', to: ROUTES.DEFAULT }]}
      />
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
        <Box sx={{ display: 'flex', gap: '1rem' }}>
          <Filters
            indexActiveFilter={indexActiveFilter}
            setIndexActiveFilter={handleSetIndexActiveFilter}
            dataOffices={GradebooksModel.offices}
          />
        </Box>
      </Box>
      <TableContainer component={Paper} sx={{ maxHeight: '100%' }} elevation={12}>
        <CommonTable
          rowClick={(row) => navigate(generatePath(ROUTES.GRADEBOOK, { id: String(row.id) }))}
          columns={columns}
          data={GradebooksModel.semesters}
          isLoading={GradebooksModel.loading.has}
        />
      </TableContainer>
      <CommonPagination paginationModel={GradebooksModel.pagination} />
    </Box>
  )
}

export default observer(Gradebooks)
