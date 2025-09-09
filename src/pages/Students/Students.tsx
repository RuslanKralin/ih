import { useSearchParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { observer } from 'mobx-react-lite'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Box, Button, Paper, Stack, TableContainer } from '@mui/material'
import { toast } from 'react-toastify'
import { Formik } from 'formik'
import * as yup from 'yup'

import { PageHeader } from 'widgets'
import { getSearchParamsObj } from 'shared/helpers'
import { CommonPagination, CommonTable, Modal, FormSelect, FormTimePicker } from 'shared/ui'
import { ROUTES } from 'shared/consts'

import { StudentsModel, getColumns } from './model'
import { PageHeaderActionButton, Filters } from './ui'

function Students() {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false)
  const [indexActiveFilter, setIndexActiveFilter] = useState(0)

  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const columns = useMemo(() => getColumns(navigate), [navigate])

  const handleSetIndexActiveFilter = useCallback((index: number) => {
    setIndexActiveFilter(index)
  }, [])

  const toggleModal = useCallback(
    (modal: 'payment' | 'group') => {
      if (modal === 'payment') {
        setIsPaymentModalOpen(!isPaymentModalOpen)
      } else if (modal === 'group') {
        setIsGroupModalOpen(!isGroupModalOpen)
      }
    },
    [isPaymentModalOpen, isGroupModalOpen]
  )

  useEffect(() => {
    const handleMouseUp = () => {
      if (StudentsModel.isDragging) {
        StudentsModel.stopDragging()
      }
    }

    document.addEventListener('mouseup', handleMouseUp)
    return () => {
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  useEffect(() => {
    StudentsModel.debounceGet(getSearchParamsObj(searchParams))

    return () => {
      StudentsModel.clear()
    }
  }, [searchParams])

  return (
    <Box onClick={() => handleSetIndexActiveFilter(0)}>
      <PageHeader
        pageName="Студенты"
        breadcrumbs={[{ text: 'Главная страница', to: ROUTES.DEFAULT }]}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            pt: '2rem',
            gap: '2rem',
            alignItems: 'center',
            '@media (max-width: 1100px)': {
              flexDirection: 'column',
              gap: '1rem',
              pt: '0'
            }
          }}
        >
          <PageHeaderActionButton toggleModal={toggleModal} />
          <Button
            onClick={() => toggleModal('payment')}
            sx={{
              height: 'fit-content',
              '@media(max-width: 600px)': {
                fontSize: '0.8rem'
              }
            }}
            variant="contained"
            color="secondary"
          >
            Отправить уведомление об оплате
          </Button>
          <Button
            onClick={() => navigate(ROUTES.NEW_STUDENT)}
            sx={{
              height: 'fit-content',
              '@media(max-width: 600px)': {
                fontSize: '0.8rem'
              }
            }}
            variant="contained"
            color="primary"
          >
            Добавить студента
          </Button>
        </Box>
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
          dataKnowledgeLevel={StudentsModel.knowledge_level}
          dataOffices={StudentsModel.offices}
        />
      </Box>

      <Modal
        open={isPaymentModalOpen}
        handleClose={() => toggleModal('payment')}
        title="Выберите дату для выставления счёта"
      >
        <Formik
          initialValues={{
            date: null
          }}
          // validationSchema={validationSchema}
          onSubmit={async (values) => {
            if (!values.date) return

            const date = new Date(values.date * 1000)
            const day = date.getDate()
            const month = date.getMonth() + 1
            const year = date.getFullYear()

            await StudentsModel.sendNotificationAboutPayment({
              day,
              month,
              year
            })

            toggleModal('payment')

            // toast.success('Уведомления отправлены!')
          }}
        >
          {({ handleSubmit }) => (
            <form onSubmit={handleSubmit}>
              <Stack spacing={2} sx={{ py: 3, px: 2 }}>
                <FormTimePicker field={'date'} label="Дата" disableFuture={true} />

                <Button size="small" type="submit" variant="contained" fullWidth>
                  Выставить счёт
                </Button>
              </Stack>
            </form>
          )}
        </Formik>
      </Modal>

      <Modal
        open={isGroupModalOpen}
        handleClose={() => toggleModal('group')}
        title="Добавление студента в группу"
      >
        <Formik
          initialValues={{
            semester: null
          }}
          validationSchema={yup.object().shape({
            semester: yup.number().required('Выберите группу')
          })}
          onSubmit={(values) => {
            if (values.semester) {
              StudentsModel.addStudentsToSemester(values.semester)
              toggleModal('group')
            }
          }}
        >
          {({ handleSubmit }) => (
            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <Stack spacing={3} sx={{ py: 3, px: 2 }}>
                <FormSelect
                  field="semester"
                  label="Выберите группу"
                  options={StudentsModel.getAvailableSemestersForSelectedStudents().reduce(
                    (acc, item) => ({
                      ...acc,
                      [item.id]: item.name || 'Без названия'
                    }),
                    {}
                  )}
                />
                <Button type="submit" size="small" variant="contained" fullWidth>
                  Добавить студентов в группу
                </Button>
              </Stack>
            </form>
          )}
        </Formik>
      </Modal>

      <TableContainer component={Paper} sx={{ maxHeight: '100%' }} elevation={12}>
        <CommonTable
          columns={columns}
          data={StudentsModel.active_students}
          isLoading={StudentsModel.loading.has}
          selectedIds={StudentsModel.selectStudents}
        />
      </TableContainer>
      <CommonPagination paginationModel={StudentsModel.pagination} />
    </Box>
  )
}

export default observer(Students)
