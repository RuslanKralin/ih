import { useMemo } from 'react'
import * as yup from 'yup'
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material'
import { observer } from 'mobx-react-lite'
import { Formik } from 'formik'

import { FormCheckbox, FormInput, FormSelect, FormTimePicker } from 'shared/ui'
import { commonNumberValidation, commonStringValidation } from 'shared/validations'

import { SemestersModel } from '../../model'

function CreateSemesterForm() {
  const validationSchema = useMemo(
    () =>
      yup.object().shape({
        name: commonStringValidation(1, 50),
        date_start: yup.date(),
        date_to: yup.date(),
        term_payment: yup.date(),
        max_count: commonNumberValidation(1, 500),
        price: commonNumberValidation(1, 500),
        link: commonStringValidation(1, 100),
        monday: yup.string(),
        tuesday: yup.string(),
        wednesday: yup.string(),
        thursday: yup.string(),
        friday: yup.string(),
        saturday: yup.string(),
        sunday: yup.string(),
        monday_room: yup.string(),
        tuesday_room: yup.string(),
        wednesday_room: yup.string(),
        thursday_room: yup.string(),
        friday_room: yup.string(),
        saturday_room: yup.string(),
        sunday_room: yup.string()
      }),
    []
  )

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
      <Formik
        initialValues={{
          name: '',
          group_name: null,
          date_start: null,
          date_to: null,
          level_knowledge: null,
          next_level_knoweledge: null,
          max_count: 0,
          price: 0,
          link: '',
          is_adult: true,
          office: null,
          schedule: null,

          term_payment: null,
          lecture1: null,
          lecture2: null,
          semesterId: null,

          monday: '',
          monday_room: '',
          tuesday: '',
          tuesday_room: '',
          wednesday: '',
          wednesday_room: '',
          thursday: '',
          thursday_room: '',
          friday: '',
          friday_room: '',
          saturday: '',
          saturday_room: '',
          sunday: '',
          sunday_room: ''
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          const schedule = {
            monday: values.monday,
            tuesday: values.tuesday,
            wednesday: values.wednesday,
            thursday: values.thursday,
            friday: values.friday,
            saturday: values.saturday,
            sunday: values.sunday,
            monday_room: values.monday_room,
            tuesday_room: values.tuesday_room,
            wednesday_room: values.wednesday_room,
            thursday_room: values.thursday_room,
            friday_room: values.friday_room,
            saturday_room: values.saturday_room,
            sunday_room: values.sunday_room
          }

          SemestersModel.create({ ...values, is_active: true }, schedule)
        }}
      >
        {({ handleSubmit, setFieldValue }) => {
          return (
            <form onSubmit={handleSubmit}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  padding: '1rem'
                }}
              >
                <Box sx={{ width: '50%', alignSelf: 'end' }}>
                  <FormControl fullWidth size="medium">
                    <InputLabel id="template-select-label">Выбрать по шаблону</InputLabel>
                    <Select
                      labelId="template-select-label"
                      id="template-select"
                      value={SemestersModel.sampleSemester?.id || ''}
                      label="Выбрать по шаблону"
                      onChange={async (e) => {
                        const patterSemesterId = e.target.value
                        await SemestersModel.getSampleSemester(Number(patterSemesterId))

                        const selectedSemester = SemestersModel.sampleSemester
                        if (selectedSemester) {
                          setFieldValue('max_count', selectedSemester.max_count || 0)
                          setFieldValue('price', selectedSemester.price || 0)
                          setFieldValue('office', selectedSemester.office?.id || null)
                        }
                      }}
                    >
                      {SemestersModel.patternSemester.map((semester) => (
                        <MenuItem key={semester.id} value={semester.id}>
                          {semester.description}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>
                <FormInput field="name" label="Название семестра" size="medium" isBorder={true} />

                <FormSelect
                  field="group_name"
                  label="Группа"
                  options={SemestersModel.patternGroup.reduce(
                    (acc, item) => ({
                      ...acc,
                      [item.id]: item.name
                    }),
                    {}
                  )}
                  size="medium"
                  onChange={(e) => {
                    const patternGroupId = e.target.value
                    SemestersModel.getSampleGroup(Number(patternGroupId))

                    const selectedGroup = SemestersModel.sampleGroup
                    if (selectedGroup) {
                      setFieldValue('level_knowledge', selectedGroup.level_knowledge?.id || null)
                      setFieldValue(
                        'next_level_knoweledge',
                        selectedGroup.next_level_knowledge?.id || null
                      )
                    }
                  }}
                />

                <Box sx={{ display: 'flex', gap: '1rem' }}>
                  <FormTimePicker field="date_start" label="Начало" />
                  <FormTimePicker field="date_to" label="Конец" />
                </Box>
                <Box sx={{ display: 'flex', gap: '1rem' }}>
                  <FormInput field="max_count" label="Человек" size="medium" />
                  <FormInput field="price" label="Цена" size="medium" />
                </Box>
                <FormTimePicker field="term_payment" label="Срок оплаты" />
                <FormSelect
                  field="level_knowledge"
                  label="Уровень знаний"
                  options={SemestersModel.knowledgeLevels.reduce(
                    (acc, item) => ({
                      ...acc,
                      [item.id]: item.short_name
                    }),
                    {}
                  )}
                  size="medium"
                />
                <FormSelect
                  field="next_level_knoweledge"
                  label="Следующий уровень знаний"
                  options={SemestersModel.knowledgeLevels.reduce(
                    (acc, item) => ({
                      ...acc,
                      [item.id]: item.short_name
                    }),
                    {}
                  )}
                  size="medium"
                  variant="outlined"
                />
                <FormInput field="link" label="Ссылка" size="medium" />

                <FormSelect
                  field="office"
                  label="Филиал"
                  options={SemestersModel.offices.reduce(
                    (acc, item) => ({
                      ...acc,
                      [item.id]: item.address
                    }),
                    {}
                  )}
                  size="medium"
                />

                <TableContainer component={Paper} sx={{ mt: 2 }}>
                  <Table
                    size="small"
                    sx={{
                      '& th, & td': {
                        border: '1px solid rgba(224, 224, 224, 1)'
                      }
                    }}
                  >
                    <TableHead>
                      <TableRow>
                        <TableCell align="center" colSpan={2}>
                          Пн
                        </TableCell>
                        <TableCell align="center" colSpan={2}>
                          Вт
                        </TableCell>
                        <TableCell align="center" colSpan={2}>
                          Ср
                        </TableCell>
                        <TableCell align="center" colSpan={2}>
                          Чт
                        </TableCell>
                        <TableCell align="center" colSpan={2}>
                          Пт
                        </TableCell>
                        <TableCell align="center" colSpan={2}>
                          Сб
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <>
                          <TableCell align="center">время</TableCell>
                          <TableCell align="center">ауд</TableCell>
                        </>
                        <>
                          <TableCell align="center">время</TableCell>
                          <TableCell align="center">ауд</TableCell>
                        </>
                        <>
                          <TableCell align="center">время</TableCell>
                          <TableCell align="center">ауд</TableCell>
                        </>
                        <>
                          <TableCell align="center">время</TableCell>
                          <TableCell align="center">ауд</TableCell>
                        </>
                        <>
                          <TableCell align="center">время</TableCell>
                          <TableCell align="center">ауд</TableCell>
                        </>
                        <>
                          <TableCell align="center">время</TableCell>
                          <TableCell align="center">ауд</TableCell>
                        </>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {(() => {
                        const selectedSchedule = SemestersModel.patternScheduleData[0]
                        if (!selectedSchedule) return null

                        const dayTimeArrays = {
                          monday: selectedSchedule.monday
                            ? selectedSchedule.monday.split(',').map((t) => t.trim())
                            : [],
                          tuesday: selectedSchedule.tuesday
                            ? selectedSchedule.tuesday.split(',').map((t) => t.trim())
                            : [],
                          wednesday: selectedSchedule.wednesday
                            ? selectedSchedule.wednesday.split(',').map((t) => t.trim())
                            : [],
                          thursday: selectedSchedule.thursday
                            ? selectedSchedule.thursday.split(',').map((t) => t.trim())
                            : [],
                          friday: selectedSchedule.friday
                            ? selectedSchedule.friday.split(',').map((t) => t.trim())
                            : [],
                          saturday: selectedSchedule.saturday
                            ? selectedSchedule.saturday.split(',').map((t) => t.trim())
                            : []
                        }

                        const maxTimeCount = Math.max(
                          dayTimeArrays.monday.length,
                          dayTimeArrays.tuesday.length,
                          dayTimeArrays.wednesday.length,
                          dayTimeArrays.thursday.length,
                          dayTimeArrays.friday.length,
                          dayTimeArrays.saturday.length
                        )

                        // Create and return the rows directly without the IIFE execution
                        return maxTimeCount > 0
                          ? Array.from({ length: maxTimeCount }).map((_, rowIndex) => (
                              <TableRow key={rowIndex}>
                                <TableCell align="center">
                                  <FormInput field="monday" variant="standard" size="small" />
                                </TableCell>
                                <TableCell align="center">
                                  <FormInput field="monday_room" size="small" variant="standard" />
                                </TableCell>

                                <TableCell align="center">
                                  <FormInput field="tuesday" variant="standard" size="small" />
                                </TableCell>
                                <TableCell align="center">
                                  <FormInput field="tuesday_room" size="small" variant="standard" />
                                </TableCell>

                                <TableCell align="center">
                                  <FormInput field="wednesday" variant="standard" size="small" />
                                </TableCell>
                                <TableCell align="center">
                                  <FormInput
                                    field="wednesday_room"
                                    size="small"
                                    variant="standard"
                                  />
                                </TableCell>

                                <TableCell align="center">
                                  <FormInput field="thursday" variant="standard" size="small" />
                                </TableCell>
                                <TableCell align="center">
                                  <FormInput
                                    field="thursday_room"
                                    size="small"
                                    variant="standard"
                                  />
                                </TableCell>

                                <TableCell align="center">
                                  <FormInput field="friday" variant="standard" size="small" />
                                </TableCell>
                                <TableCell align="center">
                                  <FormInput field="friday_room" size="small" variant="standard" />
                                </TableCell>

                                <TableCell align="center">
                                  <FormInput field="saturday" variant="standard" size="small" />
                                </TableCell>
                                <TableCell align="center">
                                  <FormInput
                                    field="saturday_room"
                                    size="small"
                                    variant="standard"
                                  />
                                </TableCell>
                              </TableRow>
                            ))
                          : null
                      })()}
                    </TableBody>
                  </Table>
                </TableContainer>

                <FormSelect
                  field="lecture1"
                  label="Преподаватель 1"
                  options={SemestersModel.teachers.reduce(
                    (acc, item) => ({
                      ...acc,
                      [item.id]: item.name_ru + ' ' + item.surname_ru
                    }),
                    {}
                  )}
                  size="medium"
                />
                <FormSelect
                  field="lecture2"
                  label="Преподаватель 2"
                  options={SemestersModel.teachers.reduce(
                    (acc, item) => ({
                      ...acc,
                      [item.id]: item.name_ru + ' ' + item.surname_ru
                    }),
                    {}
                  )}
                  size="medium"
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{ maxWidth: '8rem', minWidth: '8rem', height: '2.5rem', p: 0 }}
                    size="medium"
                  >
                    Сохранить
                  </Button>
                  <FormCheckbox field="is_adult" label="Взрослые" size="medium" />
                </Box>
              </Box>
            </form>
          )
        }}
      </Formik>
    </Box>
  )
}

export default observer(CreateSemesterForm)
