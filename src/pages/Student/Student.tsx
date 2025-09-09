import { useCallback, useEffect, useMemo, useState } from 'react'
import { Box, Button, Menu, MenuItem, Stack } from '@mui/material'
import { observer } from 'mobx-react-lite'
import { useParams } from 'react-router-dom'
import { Formik } from 'formik'
import * as yup from 'yup'
import dayjs from 'dayjs'

import { PageHeader } from 'widgets'
import { ROUTES } from 'shared/consts'
import { fullName } from 'shared/helpers'
import { Fallback, FormTimePicker, Modal } from 'shared/ui'
import { commonStringValidation, emailValidation } from 'shared/validations'
import { API } from 'services'

import { CustomTabPanel } from './ui'
import { StudentModel } from './model'
import { StudentInfo } from './ui/TabPanelItems'

const EditButtons = observer(() => {
  return (
    <Button
      type="submit"
      sx={{
        height: 'fit-content'
      }}
      variant="contained"
      color="secondary"
    >
      Сохранить
    </Button>
  )
})

function Student() {
  const { id } = useParams()
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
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

  const toggleModal = useCallback(
    (modal: 'payment') => {
      if (modal === 'payment') {
        setIsPaymentModalOpen(!isPaymentModalOpen)
      }
    },
    [isPaymentModalOpen]
  )

  useEffect(() => {
    if (id !== undefined && !isNaN(Number(id))) {
      StudentModel.id = Number(id)
    }
  }, [id])

  const validationSchema = useMemo(
    () =>
      yup.object().shape({
        name_ru: commonStringValidation(2, 50),
        surname_ru: commonStringValidation(2, 50),
        name_en: commonStringValidation(2, 50),
        surname_en: commonStringValidation(2, 50),
        email: emailValidation(),
        is_active: yup.boolean()
      }),
    []
  )

  useEffect(() => {
    StudentModel.get(Number(id), true)
    // Автоматически включаем режим редактирования при загрузке страницы
    StudentModel.isEdit = true
  }, [id])

  if (StudentModel.loading.has) {
    return <Fallback />
  }

  return (
    <>
      <Box sx={{ width: '100%' }}>
        <Formik
          enableReinitialize={true}
          initialValues={{
            name_ru: StudentModel.name_ru,
            surname_ru: StudentModel.surname_ru,
            middle_ru: StudentModel.middle_ru,
            name_en: StudentModel.name_en,
            surname_en: StudentModel.surname_en,
            middle_en: StudentModel.middle_en,
            birth: dayjs(StudentModel.birth),
            address: StudentModel.address,

            testNotes:
              StudentModel.resultsTests && StudentModel.resultsTests.length > 0
                ? `Результат теста: ${StudentModel.resultsTests[0].level}`
                : 'Нет данных о результатах теста',
            is_active: StudentModel.is_active,
            is_adult: StudentModel.is_adult,
            level: StudentModel.level?.id,
            semester: StudentModel.semesters.map((semester) => semester.id),
            payment: 'В разработке',
            phones: StudentModel.phones,
            contact_person: '',
            email: StudentModel.email,
            skype: StudentModel.skype,
            notice: StudentModel.notice,
            dateTest:
              StudentModel.resultsTests && StudentModel.resultsTests.length > 0
                ? StudentModel.resultsTests[0].date
                : '',
            resultTestTeacher:
              StudentModel.resultsTests && StudentModel.resultsTests.length > 0
                ? StudentModel.testTeacherName
                : '',
            testGrate:
              StudentModel.resultsTests && StudentModel.resultsTests.length > 0
                ? StudentModel.resultsTests[0].notice
                : '',
            testLevel:
              StudentModel.resultsTests && StudentModel.resultsTests.length > 0
                ? StudentModel.testLevelName
                : ''
          }}
          validationSchema={validationSchema}
          onSubmit={async (values: any) => {
            if (!values.level && values.testLevel) {
              values.level = values.testLevel
            }
            await StudentModel.update(values)
          }}
        >
          {({ handleSubmit }) => (
            <form onSubmit={handleSubmit}>
              <PageHeader
                pageName="Студент"
                breadcrumbs={[
                  { text: 'Главная страница', to: ROUTES.DEFAULT },
                  { text: 'Студенты', to: ROUTES.STUDENTS }
                ]}
              >
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: '2rem', gap: '2rem' }}>
                  <EditButtons />
                  <Button
                    onClick={handleClick}
                    sx={{ height: 'fit-content' }}
                    variant="contained"
                    color="primary"
                  >
                    Печать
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
                    sx={{ mt: 1 }}
                  >
                    {StudentModel.documents.map((document) => (
                      <MenuItem
                        key={document.id}
                        sx={{
                          ':hover': {
                            backgroundColor: 'rgba(55, 65, 81, 0.12)'
                          }
                        }}
                        onClick={async () => {
                          const doc = await API.document.generateDocumentFromPattern({
                            documentId: document.id,
                            studentId: StudentModel.id
                          })

                          // Create a blob from the document content
                          const blob = new Blob([doc as BlobPart], { type: 'application/rtf' })

                          // Create a URL for the blob
                          const url = URL.createObjectURL(blob)

                          // Create a temporary anchor element
                          const link = window.document.createElement('a')
                          link.href = url
                          link.download = `${document.name}.rtf` // Use document name for the file

                          // Append to the document, click it, and remove it
                          window.document.body.appendChild(link)
                          link.click()
                          window.document.body.removeChild(link)

                          // Clean up the URL object
                          URL.revokeObjectURL(url)
                        }}
                      >
                        {document.name}
                      </MenuItem>
                    ))}
                  </Menu>
                  <Button
                    onClick={() => toggleModal('payment')}
                    sx={{ height: 'fit-content' }}
                    variant="contained"
                    color="primary"
                  >
                    Отправить уведомление об оплате
                  </Button>
                </Box>
              </PageHeader>

              <>
                <StudentInfo
                  isActive={StudentModel.is_active}
                  email={StudentModel.email}
                  fullName={fullName(
                    StudentModel.surname_ru,
                    StudentModel.middle_ru,
                    StudentModel.name_ru
                  )}
                  birthDate={StudentModel.birth}
                />
                <CustomTabPanel />
              </>
            </form>
          )}
        </Formik>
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
          onSubmit={async (values) => {
            if (!values.date) return

            const date = new Date(values.date * 1000)
            const day = date.getDate()
            const month = date.getMonth() + 1
            const year = date.getFullYear()

            await StudentModel.sendNotificationAboutPayment({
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
    </>
  )
}

export default observer(Student)
