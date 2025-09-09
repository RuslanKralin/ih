import { useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { useSearchParams } from 'react-router-dom'
import { Box, TablePagination } from '@mui/material'

import PaginationModel from 'models/Pagination'

interface Props {
  paginationModel: PaginationModel
}

const CommonPagination = ({ paginationModel }: Props) => {
  let [searchParams, setSearchParams] = useSearchParams()

  useEffect(() => {
    setSearchParams((searchParams: URLSearchParams) => {
      searchParams.set('page', String(paginationModel.currentPage))
      searchParams.set('page_size', String(paginationModel.page_size))
      return searchParams
    })
  }, [searchParams])

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    paginationModel.page_size = +event.target.value
    paginationModel.currentPage = 1

    setSearchParams({ page: String(1), page_size: event.target.value })
  }

  const handleChangePage = (event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
    paginationModel.currentPage = newPage + 1

    setSearchParams({ page: String(newPage + 1), page_size: String(paginationModel.page_size) })
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 2 }}>
      <TablePagination
        page={paginationModel.currentPage - 1}
        rowsPerPage={paginationModel.page_size}
        rowsPerPageOptions={paginationModel.perPageArr}
        component="div"
        count={paginationModel.totalCount}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="Записей на странице"
      />
    </Box>
  )
}

export default observer(CommonPagination)
