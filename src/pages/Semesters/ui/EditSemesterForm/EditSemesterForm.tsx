import { useMemo, useState, useEffect } from 'react'
import { Formik } from 'formik'
import * as yup from 'yup'
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material'
import { observer } from 'mobx-react-lite'
import dayjs from 'dayjs'

import { russianWeekDays } from 'shared/consts'
import { FormCheckbox, FormInput, FormSelect, FormTimePicker, Spinner } from 'shared/ui'
import { commonNumberValidation, commonStringValidation } from 'shared/validations'

import { SemestersModel } from '../../model'

function EditSemesterForm() {
  const [isShowClasses, setIsShowClasses] = useState(false)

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
        sunday_room: yup.string(),
        schedule: yup.string()
      }),
    []
  )

  return (
    <>
      {SemestersModel.loading.has ? (
        <Spinner />
      ) : (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Formik
            initialValues={{
              is_active: SemestersModel.semester?.is_active || false,
              name: SemestersModel.semester?.name || '',
              group_name: SemestersModel.semester?.group_name
                ? SemestersModel.patternGroup.find(
                    (group) => group.name === String(SemestersModel.semester?.group_name)
                  )?.id || null
                : null,
              date_start: SemestersModel.semester
                ? dayjs(SemestersModel.semester.date_start)
                : null,
              date_to: SemestersModel.semester ? dayjs(SemestersModel.semester.date_to) : null,
              max_count: SemestersModel.semester?.max_count || 0,
              price: SemestersModel.semester?.price || 0,
              level_knowledge: SemestersModel.semester?.level_knowledge
                ? SemestersModel.semester.level_knowledge.id
                : null,
              next_level_knoweledge: SemestersModel.semester?.next_level_knoweledge
                ? SemestersModel.semester.next_level_knoweledge.id
                : null,
              link: SemestersModel.semester?.link || '',
              is_adult: SemestersModel.semester?.is_adult || false,
              office: SemestersModel.semester?.office ? SemestersModel.semester.office.id : null,
              schedule: SemestersModel.semester?.schedule
                ? SemestersModel.semester.schedule.id
                : null,
              term_payment: SemestersModel.semester
                ? dayjs(SemestersModel.semester.term_payment)
                : null,
              lecture1: SemestersModel.semester?.lecture1
                ? SemestersModel.semester.lecture1.id
                : null,
              lecture2: SemestersModel.semester?.lecture2
                ? SemestersModel.semester.lecture2.id
                : null,
              monday: SemestersModel.semester?.schedule?.monday || '',
              monday_room: SemestersModel.semester?.schedule?.monday_room || '',
              tuesday: SemestersModel.semester?.schedule?.tuesday || '',
              tuesday_room: SemestersModel.semester?.schedule?.tuesday_room || '',
              wednesday: SemestersModel.semester?.schedule?.wednesday || '',
              wednesday_room: SemestersModel.semester?.schedule?.wednesday_room || '',
              thursday: SemestersModel.semester?.schedule?.thursday || '',
              thursday_room: SemestersModel.semester?.schedule?.thursday_room || '',
              friday: SemestersModel.semester?.schedule?.friday || '',
              friday_room: SemestersModel.semester?.schedule?.friday_room || '',
              saturday: SemestersModel.semester?.schedule?.saturday || '',
              saturday_room: SemestersModel.semester?.schedule?.saturday_room || '',
              sunday: SemestersModel.semester?.schedule?.sunday || '',
              sunday_room: SemestersModel.semester?.schedule?.sunday_room || ''
            }}
            validationSchema={validationSchema}
            onSubmit={async (values) => {
              if (SemestersModel.semester) {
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

                await SemestersModel.update(SemestersModel.semester.id, values, schedule)
              }
            }}
          >
            {({ values, handleSubmit, setFieldValue }) => {
              useEffect(() => {
                if (values.schedule) {
                  const selectedSchedule = SemestersModel.patternScheduleData.find(
                    (schedule) => schedule.id === Number(values.schedule)
                  )

                  if (selectedSchedule) {
                    if (selectedSchedule.monday) {
                      setFieldValue('monday', selectedSchedule.monday)
                    }

                    if (selectedSchedule.tuesday) {
                      setFieldValue('tuesday', selectedSchedule.tuesday)
                    }

                    if (selectedSchedule.wednesday) {
                      setFieldValue('wednesday', selectedSchedule.wednesday)
                    }

                    if (selectedSchedule.thursday) {
                      setFieldValue('thursday', selectedSchedule.thursday)
                    }

                    if (selectedSchedule.friday) {
                      setFieldValue('friday', selectedSchedule.friday)
                    }

                    if (selectedSchedule.saturday) {
                      setFieldValue('saturday', selectedSchedule.saturday)
                    }

                    if (selectedSchedule.sunday) {
                      setFieldValue('sunday', selectedSchedule.sunday)
                    }
                  }
                }
              }, [values.schedule, setFieldValue])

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
                    <FormInput
                      field="name"
                      label="Название семестра"
                      size="medium"
                      isBorder={true}
                    />

                    <FormSelect
                      field="group_name"
                      label="Название группы"
                      options={SemestersModel.patternGroup.reduce(
                        (acc, item) => ({
                          ...acc,
                          [item.id]: item.name
                        }),
                        {}
                      )}
                      size="medium"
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
                    {/* <FormSelect
                      field="schedule"
                      label="Расписание"
                      options={(() => {
                        const allOptions = [
                          ...SemestersModel.all_schedule,
                          ...SemestersModel.patternScheduleData
                        ]

                        const semesterScheduleExists = allOptions.some(
                          (item) => item.id === SemestersModel.semester?.schedule?.id
                        )

                        if (!semesterScheduleExists && SemestersModel.semester?.schedule) {
                          allOptions.push(SemestersModel.semester.schedule)
                        }

                        return allOptions.reduce(
                          (acc, item) => ({
                            ...acc,
                            [item.id]: Object.entries(item)
                              .filter(([key, value]) => key !== 'id' && value)
                              .map(([key, value]) => {
                                if (key.endsWith('_room')) {
                                  return `ауд: ${value}`
                                }
                                return `${
                                  russianWeekDays[key as keyof typeof russianWeekDays] || key
                                }: ${value}`
                              })
                              .join(', ')
                          }),
                          {}
                        )
                      })()}
                      size="medium"
                    />

                    {values.schedule && (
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
                              {(() => {
                                const allSchedules = [
                                  ...SemestersModel.all_schedule,
                                  ...SemestersModel.patternScheduleData
                                ]

                                if (
                                  SemestersModel.semester?.schedule &&
                                  !allSchedules.some(
                                    (s) => s.id === SemestersModel.semester?.schedule?.id
                                  )
                                ) {
                                  allSchedules.push(SemestersModel.semester.schedule)
                                }

                                const selectedSchedule = allSchedules.find(
                                  (schedule) => schedule.id === Number(values.schedule)
                                )
                                if (!selectedSchedule) return null

                                const elements = []

                                if (selectedSchedule.monday) {
                                  elements.push(
                                    <TableCell key="ауд-header" align="center" colSpan={2}>
                                      Пн
                                    </TableCell>
                                  )
                                }

                                if (selectedSchedule.tuesday) {
                                  elements.push(
                                    <TableCell key="ауд-header" align="center" colSpan={2}>
                                      Вт
                                    </TableCell>
                                  )
                                }

                                if (selectedSchedule.wednesday) {
                                  elements.push(
                                    <TableCell key="ауд-header" align="center" colSpan={2}>
                                      Ср
                                    </TableCell>
                                  )
                                }

                                if (selectedSchedule.thursday) {
                                  elements.push(
                                    <TableCell key="ауд-header" align="center" colSpan={2}>
                                      Чт
                                    </TableCell>
                                  )
                                }

                                if (selectedSchedule.friday) {
                                  elements.push(
                                    <TableCell key="ауд-header" align="center" colSpan={2}>
                                      Пт
                                    </TableCell>
                                  )
                                }

                                if (selectedSchedule.saturday) {
                                  elements.push(
                                    <TableCell key="ауд-header" align="center" colSpan={2}>
                                      Сб
                                    </TableCell>
                                  )
                                }

                                if (selectedSchedule.sunday) {
                                  elements.push(
                                    <TableCell key="ауд-header" align="center" colSpan={2}>
                                      Вс
                                    </TableCell>
                                  )
                                }

                                return elements
                              })()}
                            </TableRow>
                            <TableRow>
                              {(() => {
                                const allSchedules = [
                                  ...SemestersModel.all_schedule,
                                  ...SemestersModel.patternScheduleData
                                ]

                                if (
                                  SemestersModel.semester?.schedule &&
                                  !allSchedules.some(
                                    (s) => s.id === SemestersModel.semester?.schedule?.id
                                  )
                                ) {
                                  allSchedules.push(SemestersModel.semester.schedule)
                                }

                                const selectedSchedule = allSchedules.find(
                                  (schedule) => schedule.id === Number(values.schedule)
                                )
                                if (!selectedSchedule) return null

                                const elements = []

                                if (selectedSchedule.monday) {
                                  elements.push(
                                    <>
                                      <TableCell key="ауд-time-header" align="center">
                                        время
                                      </TableCell>
                                      <TableCell key="ауд-room-header" align="center">
                                        ауд
                                      </TableCell>
                                    </>
                                  )
                                }

                                if (selectedSchedule.tuesday) {
                                  elements.push(
                                    <>
                                      <TableCell key="ауд-time-header" align="center">
                                        время
                                      </TableCell>
                                      <TableCell key="ауд-room-header" align="center">
                                        ауд
                                      </TableCell>
                                    </>
                                  )
                                }

                                if (selectedSchedule.wednesday) {
                                  elements.push(
                                    <>
                                      <TableCell key="ауд-time-header" align="center">
                                        время
                                      </TableCell>
                                      <TableCell key="ауд-room-header" align="center">
                                        ауд
                                      </TableCell>
                                    </>
                                  )
                                }

                                if (selectedSchedule.thursday) {
                                  elements.push(
                                    <>
                                      <TableCell key="ауд-time-header" align="center">
                                        время
                                      </TableCell>
                                      <TableCell key="ауд-room-header" align="center">
                                        ауд
                                      </TableCell>
                                    </>
                                  )
                                }

                                if (selectedSchedule.friday) {
                                  elements.push(
                                    <>
                                      <TableCell key="ауд-time-header" align="center">
                                        время
                                      </TableCell>
                                      <TableCell key="ауд-room-header" align="center">
                                        ауд
                                      </TableCell>
                                    </>
                                  )
                                }

                                if (selectedSchedule.saturday) {
                                  elements.push(
                                    <>
                                      <TableCell key="ауд-time-header" align="center">
                                        время
                                      </TableCell>
                                      <TableCell key="ауд-room-header" align="center">
                                        ауд
                                      </TableCell>
                                    </>
                                  )
                                }

                                if (selectedSchedule.sunday) {
                                  elements.push(
                                    <>
                                      <TableCell key="ауд-time-header" align="center">
                                        время
                                      </TableCell>
                                      <TableCell key="ауд-room-header" align="center">
                                        ауд
                                      </TableCell>
                                    </>
                                  )
                                }

                                return elements
                              })()}
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {(() => {
                              const allSchedules = [
                                ...SemestersModel.all_schedule,
                                ...SemestersModel.patternScheduleData
                              ]

                              if (
                                SemestersModel.semester?.schedule &&
                                !allSchedules.some(
                                  (s) => s.id === SemestersModel.semester?.schedule?.id
                                )
                              ) {
                                allSchedules.push(SemestersModel.semester.schedule)
                              }

                              const selectedSchedule = allSchedules.find(
                                (schedule) => schedule.id === Number(values.schedule)
                              )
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
                                  : [],
                                sunday: selectedSchedule.sunday
                                  ? selectedSchedule.sunday.split(',').map((t) => t.trim())
                                  : []
                              }

                              const maxTimeCount = Math.max(
                                dayTimeArrays.monday.length,
                                dayTimeArrays.tuesday.length,
                                dayTimeArrays.wednesday.length,
                                dayTimeArrays.thursday.length,
                                dayTimeArrays.friday.length,
                                dayTimeArrays.saturday.length,
                                dayTimeArrays.sunday.length
                              )

                              return Array.from({ length: maxTimeCount }).map((_, rowIndex) => (
                                <TableRow key={rowIndex}>
                                  {selectedSchedule.monday && (
                                    <>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.monday.length && (
                                          <FormInput
                                            field="monday"
                                            isEditActive={false}
                                            variant="standard"
                                            size="small"
                                          />
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.monday.length && (
                                          <FormInput
                                            field="monday_room"
                                            size="small"
                                            variant="standard"
                                          />
                                        )}
                                      </TableCell>
                                    </>
                                  )}

                                  {selectedSchedule.tuesday && (
                                    <>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.tuesday.length && (
                                          <FormInput
                                            field="tuesday"
                                            isEditActive={false}
                                            variant="standard"
                                            size="small"
                                          />
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.tuesday.length && (
                                          <FormInput
                                            field="tuesday_room"
                                            size="small"
                                            variant="standard"
                                          />
                                        )}
                                      </TableCell>
                                    </>
                                  )}

                                  {selectedSchedule.wednesday && (
                                    <>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.wednesday.length && (
                                          <FormInput
                                            field="wednesday"
                                            isEditActive={false}
                                            variant="standard"
                                            size="small"
                                          />
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.wednesday.length && (
                                          <FormInput
                                            field="wednesday_room"
                                            size="small"
                                            variant="standard"
                                          />
                                        )}
                                      </TableCell>
                                    </>
                                  )}

                                  {selectedSchedule.thursday && (
                                    <>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.thursday.length && (
                                          <FormInput
                                            field="thursday"
                                            isEditActive={false}
                                            variant="standard"
                                            size="small"
                                          />
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.thursday.length && (
                                          <FormInput
                                            field="thursday_room"
                                            size="small"
                                            variant="standard"
                                          />
                                        )}
                                      </TableCell>
                                    </>
                                  )}

                                  {selectedSchedule.friday && (
                                    <>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.friday.length && (
                                          <FormInput
                                            field="friday"
                                            isEditActive={false}
                                            variant="standard"
                                            size="small"
                                          />
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.friday.length && (
                                          <FormInput
                                            field="friday_room"
                                            size="small"
                                            variant="standard"
                                          />
                                        )}
                                      </TableCell>
                                    </>
                                  )}

                                  {selectedSchedule.saturday && (
                                    <>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.saturday.length && (
                                          <FormInput
                                            field="saturday"
                                            isEditActive={false}
                                            variant="standard"
                                            size="small"
                                          />
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.saturday.length && (
                                          <FormInput
                                            field="saturday_room"
                                            size="small"
                                            variant="standard"
                                          />
                                        )}
                                      </TableCell>
                                    </>
                                  )}

                                  {selectedSchedule.sunday && (
                                    <>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.sunday.length && (
                                          <FormInput
                                            field="sunday"
                                            isEditActive={false}
                                            variant="standard"
                                            size="small"
                                          />
                                        )}
                                      </TableCell>
                                      <TableCell align="center">
                                        {rowIndex < dayTimeArrays.sunday.length && (
                                          <FormInput
                                            field="sunday_room"
                                            size="small"
                                            variant="standard"
                                          />
                                        )}
                                      </TableCell>
                                    </>
                                  )}
                                </TableRow>
                              ))
                            })()}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    )} */}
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
      )}
    </>
  )
}

export default observer(EditSemesterForm)
