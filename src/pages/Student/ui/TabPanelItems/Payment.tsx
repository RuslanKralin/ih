import { observer } from 'mobx-react-lite'
import { Box, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { Formik, useFormikContext } from 'formik'
import { useEffect, useMemo } from 'react'
import * as yup from 'yup'
import dayjs from 'dayjs'

import { CommonTable, FormInput, FormSelect, FormTimePicker, Spinner } from 'shared/ui'
import { StudentModel } from 'pages/Student/model'
import { PaymentStatus } from 'shared/types'

const Payment = observer(function Payment() {
  const { values, setFieldValue } = useFormikContext<any>()

  const validationSchema = useMemo(
    () =>
      yup.object().shape({
        semester: yup.number().required('Выберите семестр'),
        office: yup.number().required('Выберите офис'),
        date: yup.date().required('Выберите дату'),
        status: yup.string().required('Выберите статус')
      }),
    []
  )

  const handlePriceChange = (semesterId: number, newPrice: number) => {
    const priceAsNumber = Number(newPrice)

    if (!values.semesterPrices) {
      const initialPrices: Record<number, number> = {}

      StudentModel.semesters.forEach((semester) => {
        const customPrice = StudentModel.isStudentHaveCustomPriceForSemester(semester.id)
        initialPrices[semester.id] = customPrice
          ? Number(customPrice.price)
          : Number(semester.price)
      })

      initialPrices[semesterId] = priceAsNumber

      setFieldValue('semesterPrices', initialPrices)
    } else {
      const updatedPrices = { ...values.semesterPrices }

      updatedPrices[semesterId] = priceAsNumber
      updatedPrices[semesterId] = priceAsNumber

      setFieldValue('semesterPrices', updatedPrices)
    }
  }

  const getSemesterPrice = (semesterId: number) => {
    if (values.semesterPrices && semesterId in values.semesterPrices) {
      return values.semesterPrices[semesterId]
    }

    const customPrice = StudentModel.isStudentHaveCustomPriceForSemester(semesterId)
    if (customPrice) {
      return Number(customPrice.price)
    }

    const semester = StudentModel.semesters.find((sem) => sem.id === semesterId)
    return semester ? Number(semester.price) : 0
  }

  const isLoading = StudentModel.semesters.length === 0

  useEffect(() => {
    if (!values.semesterPrices && StudentModel.semesters.length > 0) {
      const initialPrices: Record<number, number> = {}

      StudentModel.semesters.forEach((semester) => {
        const customPrice = StudentModel.isStudentHaveCustomPriceForSemester(semester.id)
        initialPrices[semester.id] = customPrice
          ? Number(customPrice.price)
          : Number(semester.price)
      })

      setFieldValue('semesterPrices', initialPrices)
    }
  }, [])

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <Paper sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', p: 8 }}>
        <Typography variant="h3">Цена за группы:</Typography>

        <Stack spacing={2}>
          {isLoading ? (
            <Spinner />
          ) : (
            <>
              {StudentModel.semesters.map((semester) => (
                <Box key={semester.id} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography
                    sx={{ maxWidth: '300px', width: '100%' }}
                    variant="h6"
                  >{`Название: ${semester.name}`}</Typography>
                  <TextField
                    variant="standard"
                    disabled={!StudentModel.isEdit}
                    value={getSemesterPrice(semester.id)}
                    onChange={(e) => handlePriceChange(semester.id, Number(e.target.value))}
                    size="small"
                  />
                </Box>
              ))}
            </>
          )}
        </Stack>
      </Paper>

      <Paper sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', p: 8 }}>
        <Typography variant="h3">Платежи:</Typography>

        <CommonTable
          isLoading={StudentModel.loading.has}
          columns={[
            { title: 'Название семестра', key: 'semesterName' },
            { title: 'Адрес офиса', key: 'officeAddress' },
            { title: 'Дата', key: 'date' },
            { title: 'Сумма', key: 'price' },
            { title: 'Статус', key: 'status' }
          ]}
          data={StudentModel.payments.map((payment) => ({
            semesterName: payment.semester.name,
            officeAddress: payment.semester.office.address,
            date: `${payment.day} ${payment.month} ${payment.year}`,
            price: payment.price,
            status:
              PaymentStatus[payment.status as unknown as keyof typeof PaymentStatus] ||
              payment.status
          }))}
          footerContent={
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: 2 }}>
              <Box
                sx={{
                  width: '100%'
                }}
              >
                <Box sx={{ display: 'flex' }}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    Итого:{' '}
                    {StudentModel.payments.reduce((sum, payment) => sum + Number(payment.price), 0)}
                  </Typography>
                </Box>
              </Box>
            </Box>
          }
        />
      </Paper>

      <Paper sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', p: 8 }}>
        <Typography variant="h3">Добавить оплату:</Typography>

        <Stack spacing={2}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Formik
              initialValues={{
                semester: 0,
                office: 0,
                date: null,
                status: null,
                price: 0
              }}
              validationSchema={validationSchema}
              onSubmit={(values) => {
                const dateNumber = dayjs(values.date).unix()
                const date = dayjs.unix(dateNumber * 1000)

                StudentModel.createPayment({
                  day: String(date.date()),
                  month: String(date.month()),
                  year: String(date.year()),
                  price: values.price,
                  status: values.status || PaymentStatus.EMPTY,
                  student: StudentModel.id,
                  semester: values.semester
                })
              }}
            >
              {({ values, submitForm }) => (
                <>
                  <FormSelect
                    field="semester"
                    label="Семестр"
                    options={StudentModel.all_semestrs.reduce(
                      (acc, item) => ({
                        ...acc,
                        [item.id]: item.name
                      }),
                      {}
                    )}
                    size="small"
                  />
                  <FormSelect
                    field="office"
                    label="Офис"
                    options={StudentModel.offices.reduce(
                      (acc, item) => ({
                        ...acc,
                        [item.id]: item.address
                      }),
                      {}
                    )}
                    size="small"
                  />
                  <FormInput field="price" label="Сумма" size="small" />
                  <FormTimePicker field="date" label="Дата" />
                  <FormSelect
                    field="status"
                    label="Статус"
                    options={{
                      N: PaymentStatus.N,
                      T: PaymentStatus.T,
                      BN: PaymentStatus.BN,
                      EMPTY: PaymentStatus.EMPTY
                    }}
                    size="small"
                  />
                  <Button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      e.preventDefault()
                      submitForm()
                    }}
                  >
                    Добавить
                  </Button>
                </>
              )}
            </Formik>
          </Box>
        </Stack>
      </Paper>
    </Box>
  )
})

export default Payment
