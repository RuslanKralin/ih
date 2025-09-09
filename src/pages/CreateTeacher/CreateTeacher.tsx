import { useEffect, useMemo } from 'react'
import { observer } from 'mobx-react-lite'
import { Box, Button, Divider, Paper, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { Formik } from 'formik'
import * as yup from 'yup'
import { transliterate } from 'transliteration'

import { PageHeader } from 'widgets'
import { ROUTES, russianWeekDays } from 'shared/consts'
import { Fallback, FormCheckbox, FormInput, FormSelect, Spinner } from 'shared/ui'
import { commonNumberValidation, commonStringValidation, emailValidation } from 'shared/validations'

import { CreateTeacherModel } from './model'

function CreateTeacher() {
  const navigate = useNavigate()

  const transliterateToEnglish = (text: string) => {
    return transliterate(text)
  }

  const validationSchema = useMemo(
    () =>
      yup.object().shape({
        name_ru: commonStringValidation(),
        surname_ru: commonStringValidation(),
        middle_ru: commonStringValidation(),
        name_en: commonStringValidation(),
        surname_en: commonStringValidation(),
        middle_en: commonStringValidation(),

        email: emailValidation(),
        skype: commonStringValidation(),
        phone: commonStringValidation()
      }),
    []
  )

  useEffect(() => {
    CreateTeacherModel.get()
  }, [])

  if (CreateTeacherModel.loading.has) {
    return <Fallback />
  }

  return (
    <Formik
      enableReinitialize={false}
      initialValues={{
        name_ru: '',
        middle_ru: '',
        surname_ru: '',
        name_en: '',
        middle_en: '',
        surname_en: '',

        is_active: false,
        is_native: false,
        can_adult: false,
        can_children: false,
        can_test: false,
        can_ielts: false,

        email: '',
        phone: '',
        notice: '',
        skype: '',

        level: null,
        want_schedule: null,
        want_offices: []
      }}
      validationSchema={validationSchema}
      onSubmit={async (values) => {
        await CreateTeacherModel.create(values)
        if (CreateTeacherModel.isTeacherCreated) {
          // toast.success('Преподаватель успешно создан!')
          navigate(ROUTES.TEACHERS)
        }
      }}
    >
      {({ handleSubmit, setFieldValue }) => (
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <PageHeader
            pageName="Создать преподавателя"
            breadcrumbs={[
              { text: 'Главная страница', to: ROUTES.DEFAULT },
              { text: 'Преподаватели', to: ROUTES.TEACHERS }
            ]}
          >
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: '2rem' }}>
              <Button sx={{ height: 'fit-content' }} type="submit" variant="contained">
                Создать преподавателя
              </Button>
            </Box>
          </PageHeader>

          <Stack component={Paper} elevation={1} gap={2} padding={2}>
            <Typography variant="h6">Анкета</Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Stack sx={{ width: '46%', gap: 2 }}>
                <FormInput
                  field="middle_ru"
                  label="Фамилия на русском"
                  size="small"
                  focused
                  onChange={(e) => {
                    const englishMiddle = transliterateToEnglish(e.target.value)
                    setFieldValue('middle_ru', e.target.value)
                    setFieldValue('middle_en', englishMiddle)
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
                  field="surname_ru"
                  label="Отчество на русском"
                  size="small"
                  onChange={(e) => {
                    const englishSurname = transliterateToEnglish(e.target.value)
                    setFieldValue('surname_ru', e.target.value)
                    setFieldValue('surname_en', englishSurname)
                  }}
                />
              </Stack>
              <Stack sx={{ width: '46%', gap: 2 }}>
                <FormInput field="middle_en" label="Фамилия на английском" size="small" />
                <FormInput field="name_en" label="Имя на английском" size="small" />
                <FormInput field="surname_en" label="Отчество на английском" size="small" />
              </Stack>
            </Box>

            <Divider />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
              <FormInput field="phone" label="Номер телефона" size="small" />
              <FormInput field="email" label="Почта" size="small" />
              <FormInput field="skype" label="Skype" size="small" />
            </Box>

            <Divider />
            <FormInput field="notice" label="Примечание" size="small" />
            <FormSelect
              field="level"
              label="Уровень знаний"
              options={CreateTeacherModel.knowledge_level.reduce(
                (acc, item) => ({
                  ...acc,
                  [item.id]: item.short_name
                }),
                {}
              )}
              size="small"
            />
            <FormSelect
              field="want_offices"
              label="Желаемые филиалы"
              multiple
              options={CreateTeacherModel.want_offices.reduce(
                (acc, item) => ({
                  ...acc,
                  [item.id]: item.address
                }),
                {}
              )}
              size="small"
            />
            <FormSelect
              field="want_schedule"
              label="Желаемое расписание"
              options={CreateTeacherModel.want_schedule.reduce(
                (acc, item) => ({
                  ...acc,
                  [item.id]: Object.entries(item)
                    .filter(([key, value]) => key !== 'id' && value)
                    .map(
                      ([key, value]) =>
                        `${russianWeekDays[key as keyof typeof russianWeekDays]}: ${value}`
                    )
                    .join(', ')
                }),
                {}
              )}
              size="small"
            />
            <Divider />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
              <FormCheckbox field="is_active" label="Работает в IH" />
              <FormCheckbox field="is_native" label="Носитель языка" />
              <FormCheckbox field="can_adult" label="Взрослые группы" />
              <FormCheckbox field="can_children" label="Детские группы" />
              <FormCheckbox field="can_test" label="Может тестировать" />
              <FormCheckbox field="can_ielts" label="Тестирует IELTS" />
            </Box>
          </Stack>
        </form>
      )}
    </Formik>
  )
}

export default observer(CreateTeacher)
