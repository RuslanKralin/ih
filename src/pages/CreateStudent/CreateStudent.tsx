import * as yup from 'yup'
import { Formik } from 'formik'
import { useEffect, useMemo, useState } from 'react'
import { Box, Button, Divider, Paper, Stack, Typography } from '@mui/material'
import { observer } from 'mobx-react-lite'
import { useNavigate } from 'react-router-dom'
import { transliterate } from 'transliteration'
import { MdDeleteForever } from 'react-icons/md'

import { PageHeader } from 'widgets'
import { ROUTES, russianWeekDays } from 'shared/consts'
import { Fallback, FormCheckbox, FormInput, FormSelect, FormTimePicker } from 'shared/ui'
import { commonStringValidation, emailValidation } from 'shared/validations'
import { Phone } from 'shared/types'

import { CreateStudentModel } from './model'

function CreateStudent() {
  const navigate = useNavigate()

  const [createdPhones, setCreatedPhones] = useState<Phone[]>(CreateStudentModel.phonesToCreate)

  const transliterateToEnglish = (text: string) => {
    return transliterate(text)
  }

  useEffect(() => {
    CreateStudentModel.get()
  }, [])

  const validationSchema = useMemo(
    () =>
      yup.object().shape({
        name_ru: commonStringValidation(3, 200),
        surname_ru: commonStringValidation(3, 200),
        middle_ru: commonStringValidation(3, 200, false),
        name_en: commonStringValidation(3, 200),
        surname_en: commonStringValidation(3, 200),
        middle_en: commonStringValidation(0, 200, false),
        work: commonStringValidation(3, 200, false),
        email: emailValidation(),
        adress: commonStringValidation(3, 200, false),
        notice: commonStringValidation(3, 300, false)
      }),
    []
  )

  if (CreateStudentModel.loading.has) {
    return <Fallback />
  }

  return (
    <Formik
      initialValues={{
        name_ru: '',
        surname_ru: '',
        middle_ru: '',
        name_en: '',
        surname_en: '',
        middle_en: '',

        birth: null,
        work: '',
        email: '',
        // phone: '',
        address: '',

        level: '',
        semestr: '',
        group: '',
        branch: '',
        notice: '',
        is_active: true,
        is_adult: false,
        semesterId: '',

        testDate: null,
        testLecturer: null,
        testLevel: null,
        testNotice: ''
      }}
      validationSchema={validationSchema}
      onSubmit={async (values: any) => {
        CreateStudentModel.phonesToCreate = createdPhones.filter(
          (phone) => phone.number.trim() !== '' || phone.owner.trim() !== ''
        )

        values.level = values.testLevel

        // Заполняем объект test в модели
        CreateStudentModel.setTest({
          testDate: values.testDate,
          testLecturer: values.testLecturer,
          testLevel: values.testLevel,
          testNotice: values.testNotice
        })

        await CreateStudentModel.create(values, values.semesterId)
        navigate(ROUTES.STUDENTS)
      }}
    >
      {({ handleSubmit, setFieldValue, values }) => {
        const handleAddContact = () => {
          const newPhone: Phone = {
            number: '',
            owner: '',
            student: CreateStudentModel.studentId || 0
          }

          const createdPhonesArray = [newPhone, ...createdPhones]

          setCreatedPhones(createdPhonesArray)

          // Обновляем phonesToCreate в модели
          CreateStudentModel.phonesToCreate = createdPhonesArray

          createdPhonesArray.forEach((phone, index) => {
            setFieldValue(`additional_phone${index}`, phone.number)
            setFieldValue(`additional_contact_person${index}`, phone.owner)
          })
        }

        return (
          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <PageHeader
              pageName="Создать студента"
              breadcrumbs={[
                { text: 'Главная страница', to: ROUTES.DEFAULT },
                { text: 'Студенты', to: ROUTES.STUDENTS }
              ]}
            >
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: '2rem' }}>
                <Button sx={{ height: 'fit-content' }} type="submit" variant="contained">
                  Создать студента
                </Button>
              </Box>
            </PageHeader>
            <Stack component={Paper} elevation={1} gap={2} padding={2}>
              <Typography variant="h6">Анкета</Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Stack sx={{ width: '46%', gap: 2 }}>
                  <FormInput
                    field="surname_ru"
                    label="Фамилия на русском"
                    size="small"
                    focused
                    onChange={(e) => {
                      const englishMiddle = transliterateToEnglish(e.target.value)
                      setFieldValue('surname_ru', e.target.value)
                      setFieldValue('surname_en', englishMiddle)
                    }}
                  />
                  <FormInput
                    field="name_ru"
                    label="Имя на русском"
                    size="small"
                    onChange={(e) => {
                      const englishName = transliterateToEnglish(e.target.value)
                      setFieldValue('name_ru', e.target.value)
                      setFieldValue('name_en', englishName)
                    }}
                  />
                  <FormInput
                    field="middle_ru"
                    label="Отчество на русском"
                    size="small"
                    onChange={(e) => {
                      const englishSurname = transliterateToEnglish(e.target.value)
                      setFieldValue('middle_ru', e.target.value)
                      setFieldValue('middle_en', englishSurname)
                    }}
                  />
                </Stack>

                <Stack sx={{ width: '46%', gap: 2 }}>
                  <FormInput field="surname_en" label="Фамилия на английском" size="small" />
                  <FormInput field="name_en" label="Имя на английском" size="small" />
                  <FormInput field="middle_en" label="Отчество на английском" size="small" />
                </Stack>
              </Box>

              <Divider />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '46%' }}>
                  <FormTimePicker field="birth" label="Дата рождения" disableFuture={false} />
                </Box>

                <Divider />
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '46%' }}>
                  <FormInput field="address" label="Адрес" size="small" type="text" />
                  <FormInput field="email" label="Почта" size="small" type="email" />
                </Box>
              </Box>
              <Divider />

              <Box sx={{ display: 'flex', position: 'relative', alignItems: 'center', py: 2 }}>
                <Typography sx={{ fontSize: '1.5rem', textAlign: 'center', width: '100%' }}>
                  Телефоны
                </Typography>
                <Button
                  onClick={handleAddContact}
                  variant="contained"
                  size="small"
                  sx={{
                    maxWidth: '10rem',
                    minWidth: '10rem',
                    height: '3rem',
                    position: 'absolute',
                    right: 0
                  }}
                >
                  Добавить поле
                </Button>
              </Box>
              {createdPhones.map((_, index) => (
                <Box
                  key={index}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    alignItems: 'center',
                    mb: 2
                  }}
                >
                  <FormInput
                    field={`additional_phone${index}`}
                    label="Номер телефона"
                    size="small"
                    onChange={(e) => {
                      const value = e.target.value
                      if (createdPhones[index]) {
                        const updatedPhone = { ...createdPhones[index], number: value }
                        const updatedPhones = [...createdPhones]
                        updatedPhones[index] = updatedPhone
                        setCreatedPhones(updatedPhones)
                        setFieldValue('phones', updatedPhones)
                      }
                    }}
                  />{' '}
                  <FormInput
                    field={`additional_contact_person${index}`}
                    label="Контактное лицо"
                    size="small"
                    onChange={(e) => {
                      const value = e.target.value
                      if (createdPhones[index]) {
                        const updatedPhone = { ...createdPhones[index], owner: value }
                        const updatedPhones = [...createdPhones]
                        updatedPhones[index] = updatedPhone
                        setCreatedPhones(updatedPhones)
                        setFieldValue('phones', updatedPhones)
                      }
                    }}
                  />{' '}
                  <Button
                    onClick={() => {
                      setCreatedPhones(createdPhones.filter((_, i) => i !== index))
                      setFieldValue(
                        'phones',
                        createdPhones.filter((_, i) => i !== index)
                      )
                    }}
                  >
                    <MdDeleteForever size={30} color="#922E2E" />
                  </Button>
                </Box>
              ))}

              <Divider />
              <Box sx={{ display: 'flex', position: 'relative', alignItems: 'center', py: 2 }}>
                <Typography sx={{ fontSize: '1.5rem', textAlign: 'center', width: '100%' }}>
                  Тестирование
                </Typography>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  alignItems: 'center',
                  mb: 2
                }}
              >
                <FormTimePicker field="testDate" label="Дата тестирования" disableFuture={false} />{' '}
                <FormSelect
                  field="testLecturer"
                  label="Кто тестировал"
                  options={CreateStudentModel.teachers.reduce(
                    (acc, item) => ({
                      ...acc,
                      [item.id]: item.name_ru + ' ' + item.surname_ru
                    }),
                    {}
                  )}
                  size="small"
                />
                <FormSelect
                  field="testLevel"
                  label="Уровень"
                  size="small"
                  options={CreateStudentModel.KnowledgeLevelData.reduce(
                    (acc, item) => ({
                      ...acc,
                      [item.id]: item.short_name
                    }),
                    {}
                  )}
                />
              </Box>
              <FormInput field="testNotice" label="Примечание" size="small" />
              <Divider />
              <Box sx={{ display: 'flex', position: 'relative', alignItems: 'center', py: 2 }}>
                <Typography sx={{ fontSize: '1.5rem', textAlign: 'center', width: '100%' }}>
                  Группа
                </Typography>
              </Box>
              <FormSelect
                field="group"
                label="группа"
                size="small"
                options={CreateStudentModel.semester
                  .filter(
                    (item) =>
                      (!values.level && !values.testLevel) ||
                      item.level_knowledge?.id === Number(values.level) ||
                      item.level_knowledge?.id === Number(values.testLevel)
                  )
                  .reduce<{ [key: string]: string }>((acc, item) => {
                    const scheduleDetails = Object.entries(item.schedule)
                      .filter(([key, value]) => key !== 'id' && value)
                      .map(
                        ([key, value]) =>
                          `${russianWeekDays[key as keyof typeof russianWeekDays]}: ${value}`
                      )
                      .join(', ')

                    return {
                      ...acc,
                      [item.id]: `Название: ${item.name}; Филиал: ${
                        item.office?.address
                      }; Уровень: ${
                        item.level_knowledge?.short_name || ''
                      }; Расписание: ${scheduleDetails}`
                    }
                  }, {})}
              />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                <FormInput field="notice" label="Примечание" size="small" />
                <FormCheckbox field="is_active" label="Активный" />
                <FormCheckbox field="is_adult" label="Взрослый" />
              </Box>
            </Stack>
          </form>
        )
      }}
    </Formik>
  )
}

export default observer(CreateStudent)
