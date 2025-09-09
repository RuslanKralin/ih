import { useFormikContext } from 'formik'
import { observer } from 'mobx-react-lite'
import { Box, Divider, Paper, Stack, Typography } from '@mui/material'
import { transliterate } from 'transliteration'

import { FormInput, FormTimePicker, FormSelect } from 'shared/ui'
import { Teacher } from 'shared/types'

import { StudentModel } from '../../model'

function Questionary() {
  const { values, setFieldValue } = useFormikContext()

  const transliterateToEnglish = (text: string) => {
    return transliterate(text)
  }

  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <Paper
          elevation={8}
          sx={{ display: 'flex', justifyContent: 'space-between', padding: '2rem' }}
        >
          <Stack sx={{ width: '46%' }} spacing={2}>
            <Typography>ФИО (рус)</Typography>
            <FormInput
              field="surname_ru"
              isEditActive={StudentModel.isEdit}
              label="Фамилия"
              size="small"
              onChange={(e) => {
                const englishMiddle = transliterateToEnglish(e.target.value)
                setFieldValue('surname_ru', e.target.value)
                setFieldValue('surname_en', englishMiddle)
              }}
            />
            <FormInput
              field="name_ru"
              isEditActive={StudentModel.isEdit}
              label="Имя"
              size="small"
              onChange={(e) => {
                const englishName = transliterateToEnglish(e.target.value)
                setFieldValue('name_ru', e.target.value)
                setFieldValue('name_en', englishName)
              }}
            />
            <FormInput
              field="middle_ru"
              isEditActive={StudentModel.isEdit}
              label="Отчество"
              size="small"
              onChange={(e) => {
                const englishSurname = transliterateToEnglish(e.target.value)
                setFieldValue('middle_ru', e.target.value)
                setFieldValue('middle_en', englishSurname)
              }}
            />

            <FormTimePicker
              field="birth"
              label="Дата рождения"
              disabled={!StudentModel.isEdit}
              disableFuture={true}
            />
          </Stack>
          <Stack sx={{ width: '46%' }} spacing={2}>
            {' '}
            <Typography>ФИО (англ)</Typography>
            <FormInput
              field="surname_en"
              isEditActive={StudentModel.isEdit}
              label="Surname"
              size="small"
            />
            <FormInput
              field="name_en"
              isEditActive={StudentModel.isEdit}
              label="Name"
              size="small"
            />
            <FormInput
              field="middle_en"
              isEditActive={StudentModel.isEdit}
              label="Middle name"
              size="small"
            />
            <FormInput
              field="address"
              isEditActive={StudentModel.isEdit}
              label="Адрес"
              size="small"
            />
          </Stack>
        </Paper>
        <Paper elevation={8} sx={{ padding: '2rem' }}>
          <Typography
            sx={{ display: 'flex', justifyContent: 'center', mb: '1rem', fontSize: '1.5rem' }}
          >
            Результаты тестирования
          </Typography>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '1rem',
              alignItems: 'center',
              mb: 2
            }}
          >
            <FormTimePicker
              field="dateTest"
              label="Дата тестирования"
              disableFuture={false}
              disabled={!StudentModel.isEdit}
            />
            <FormSelect
              field="resultTestTeacher"
              label="Кто тестировал"
              disabled={!StudentModel.isEdit}
              options={StudentModel.teachers.reduce(
                (acc: Record<string, string>, item: Teacher) => ({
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
              disabled={!StudentModel.isEdit}
              size="small"
              options={StudentModel.all_levels ? StudentModel.all_levels.reduce(
                (acc: Record<string, string>, item: any) => ({
                  ...acc,
                  [item.id]: item.short_name
                }),
                {}
              ) : {}}
            />
          </Box>
          <FormInput 
            field="testGrate" 
            isEditActive={StudentModel.isEdit} 
            label="Примечание" 
            size="small" 
          />
        </Paper>
        <Paper
          elevation={8}
          sx={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}
        >
          <Typography
            sx={{ display: 'flex', justifyContent: 'center', mb: '1rem', fontSize: '1.5rem' }}
          >
            Примечание
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
            <FormInput
              multiline={true}
              rows={1}
              maxRows={5}
              field="notice"
              isEditActive={StudentModel.isEdit}
              label="Примечание"
              size="small"
            />
          </Box>
        </Paper>
      </Box>
    </>
  )
}

export default observer(Questionary)
