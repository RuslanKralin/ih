import { observer } from 'mobx-react-lite'
import { useEffect, useMemo, useState } from 'react'
import { Box, Button, Paper, TableContainer, useMediaQuery, useTheme } from '@mui/material'
import { useSearchParams } from 'react-router-dom'

import { PageHeader } from 'widgets'
import { ROUTES } from 'shared/consts'
import { CheckboxFilter, CommonTable, Fallback, Modal } from 'shared/ui'
import { getSearchParamsObj } from 'shared/helpers'

import { SemestersModel, getColumns } from './model'
import { CreateSemesterForm, EditSemesterForm } from './ui'

function Semesters() {
  const [searchParams] = useSearchParams()

  const [checked, setChecked] = useState<boolean>(searchParams.get('is_active') === 'true' || true)

  const columns = useMemo(() => getColumns(String(checked)), [checked])

  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  useEffect(() => {
    const params = getSearchParamsObj(searchParams)
    SemestersModel.get(params)

    return () => {
      SemestersModel.clear()
    }
  }, [searchParams])

  if (SemestersModel.loading.has) {
    return <Fallback />
  }

  return (
    <Box>
      <PageHeader
        pageName="Семестры"
        breadcrumbs={[{ text: 'Главная страница', to: ROUTES.DEFAULT }]}
      >
        <Button
          onClick={() => SemestersModel.toggleCreateForm()}
          sx={{ height: 'fit-content' }}
          variant="contained"
          color="primary"
        >
          Добавление семестра
        </Button>
      </PageHeader>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <CheckboxFilter
          name="is_active"
          label="Только активные"
          type="checkbox"
          defaultChecked={checked}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            searchParams.set('is_active', String(e.target.checked))
            setChecked(e.target.checked)
          }}
        />
      </Box>
      <Modal
        open={SemestersModel.isShowCreateForm}
        handleClose={() => {
          SemestersModel.toggleCreateForm()
          SemestersModel.sampleSemester = undefined
        }}
        title="Добавление семестра"
        children={<CreateSemesterForm />}
      />
      <Modal
        open={SemestersModel.isShowEditForm}
        handleClose={() => {
          SemestersModel.toggleEditForm()
        }}
        title="Редактирование семестра"
        children={<EditSemesterForm />}
      />
      <TableContainer
        component={Paper}
        sx={{
          maxHeight: { xs: '70vh', sm: '75vh', md: '80vh', lg: '85vh' },
          overflow: 'auto',
          width: '100%'
        }}
        elevation={12}
      >
        <Box
          sx={{
            minWidth: { xs: '1000px', sm: '1200px', md: '100%' },
            overflowX: 'auto'
          }}
        >
          <CommonTable
            columns={columns}
            isLoading={SemestersModel.loading.has}
            data={SemestersModel.semesters}
            isScale={!isMobile}
          />
        </Box>
      </TableContainer>
    </Box>
  )
}

export default observer(Semesters)
