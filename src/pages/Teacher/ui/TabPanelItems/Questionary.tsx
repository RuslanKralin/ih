import { observer } from 'mobx-react-lite'
import { useFormikContext } from 'formik'
import { Box, Paper, Stack, Typography } from '@mui/material'
import { transliterate } from 'transliteration'

import { FormCheckbox, FormInput, FormSelect } from 'shared/ui'
import { TeacherModel } from 'pages/Teacher/model'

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
              isEditActive={TeacherModel.isEdit}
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
              isEditActive={TeacherModel.isEdit}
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
              isEditActive={TeacherModel.isEdit}
              label="Отчество"
              size="small"
              onChange={(e) => {
                const englishSurname = transliterateToEnglish(e.target.value)
                setFieldValue('middle_ru', e.target.value)
                setFieldValue('middle_en', englishSurname)
              }}
            />
          </Stack>
          <Stack sx={{ width: '46%' }} spacing={2}>
            {' '}
            <Typography>ФИО (англ)</Typography>
            <FormInput
              field="surname_en"
              isEditActive={TeacherModel.isEdit}
              label="Surname"
              size="small"
            />
            <FormInput
              field="name_en"
              isEditActive={TeacherModel.isEdit}
              label="Name"
              size="small"
            />
            <FormInput
              field="middle_en"
              isEditActive={TeacherModel.isEdit}
              label="Middle name"
              size="small"
            />
          </Stack>
        </Paper>

        <Paper elevation={8} sx={{ padding: '2rem' }}>
          <Typography
            sx={{ display: 'flex', justifyContent: 'center', mb: '1rem', fontSize: '1.5rem' }}
          >
            Квалификация
          </Typography>
          <Box
            sx={{ display: 'flex', justifyContent: 'space-between', mb: '1rem', flexWrap: 'wrap' }}
          >
            <FormCheckbox field="is_active" label="Работает в IH" disabled={!TeacherModel.isEdit} />
            <FormCheckbox
              field="is_native"
              label="Носитель языка"
              disabled={!TeacherModel.isEdit}
            />
            <FormCheckbox
              field="can_children"
              label="Взрослые группы"
              disabled={!TeacherModel.isEdit}
            />
            <FormCheckbox
              field="can_test"
              label="Может тестировать"
              disabled={!TeacherModel.isEdit}
            />
            <FormCheckbox
              field="can_ielts"
              label="Тестирует IELTS"
              disabled={!TeacherModel.isEdit}
            />
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <FormSelect
              field="level"
              label="Уровень знаний"
              options={TeacherModel.knowledge_level.reduce(
                (acc, item) => ({
                  ...acc,
                  [item.id]: item.short_name
                }),
                {}
              )}
              size="small"
              disabled={!TeacherModel.isEdit}
            />
          </Box>
        </Paper>
        <Paper elevation={8} sx={{ padding: '2rem' }}>
          <Typography
            sx={{ display: 'flex', justifyContent: 'center', mb: '1rem', fontSize: '1.5rem' }}
          >
            Примечания
          </Typography>
          <FormInput
            multiline={true}
            rows={1}
            maxRows={5}
            field="notice"
            isEditActive={TeacherModel.isEdit}
            label="Примечание"
            size="small"
          />
        </Paper>
      </Box>
    </>
  )
}

export default observer(Questionary)
