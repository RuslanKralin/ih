import * as yup from 'yup'
import { Formik } from 'formik'
import { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Box, Button, Paper, Typography } from '@mui/material'
import { TbArrowBackUp } from 'react-icons/tb'
import { GiCheckMark } from 'react-icons/gi'
import { FaRegEdit } from 'react-icons/fa'
import { MdDeleteForever } from 'react-icons/md'
import { toast } from 'react-toastify'

import { commonStringTimeValidation } from 'shared/validations'
import { Spinner } from 'shared/ui'
import { TimeInput } from 'shared/ui/Form'
import { PatternScheduleBase, ScheduleBase } from 'shared/types'

import { PatternScheduleModel } from './model'

function PatternSchedule() {
  const [isActive, setIsActive] = useState<number | null>(null)

  useEffect(() => {
    PatternScheduleModel.get()
  }, [])

  const validationSchema = yup.object().shape({
    monday: commonStringTimeValidation(),
    tuesday: commonStringTimeValidation(),
    wednesday: commonStringTimeValidation(),
    thursday: commonStringTimeValidation(),
    friday: commonStringTimeValidation(),
    saturday: commonStringTimeValidation()
  })

  const compareValues = (newValues: PatternScheduleBase, oldValues: PatternScheduleBase) => {
    for (let key in newValues) {
      if (
        newValues[key as keyof PatternScheduleBase] !== oldValues[key as keyof PatternScheduleBase]
      ) {
        return true
      }
    }
    return false
  }
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Пн
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Вт
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Ср
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Чт
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Пт
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Сб
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Действия
        </Typography>
      </Box>
      {PatternScheduleModel.isAddNote ? (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Formik
            initialValues={{
              monday: '',
              tuesday: '',
              wednesday: '',
              thursday: '',
              friday: '',
              saturday: ''
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              if (
                values.monday !== '' ||
                values.tuesday !== '' ||
                values.wednesday !== '' ||
                values.thursday !== '' ||
                values.friday !== '' ||
                values.saturday !== ''
              ) {
                PatternScheduleModel.create(values)
              } else {
                toast.info('Нужно заполнить хотя бы один день')
              }
            }}
          >
            {({ handleSubmit }) => (
              <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '2rem',
                    '@media (max-width: 600px)': {
                      flexDirection: 'column',
                      gap: '1rem'
                    }
                  }}
                >
                  <TimeInput field="monday" label="Понедельник" size="small" />
                  <TimeInput field="tuesday" label="Вторник" size="small" />
                  <TimeInput field="wednesday" label="Среда" size="small" />
                  <TimeInput field="thursday" label="Четверг" size="small" />
                  <TimeInput field="friday" label="Пятница" size="small" />
                  <TimeInput field="saturday" label="Суббота" size="small" />

                  <Button
                    type="submit"
                    variant="contained"
                    sx={{ maxWidth: '8rem', minWidth: '8rem', height: '2.5rem', p: 0 }}
                    size="small"
                  >
                    Сохранить
                  </Button>
                </Box>
              </form>
            )}
          </Formik>
        </Box>
      ) : (
        <Button
          onClick={() => PatternScheduleModel.toggleShowAddNote()}
          variant="contained"
          size="small"
          sx={{ maxWidth: '8rem', minWidth: '8rem', alignSelf: 'end', height: '2.5rem' }}
        >
          Добавить
        </Button>
      )}

      {PatternScheduleModel.loading.has ? (
        <Spinner />
      ) : (
        <>
          {PatternScheduleModel.patternSchedule.map((schedule, index) => (
            <Formik
              key={schedule.id}
              initialValues={{
                monday: schedule.monday,
                tuesday: schedule.tuesday,
                wednesday: schedule.wednesday,
                thursday: schedule.thursday,
                friday: schedule.friday,
                saturday: schedule.saturday
              }}
              validationSchema={validationSchema}
              onSubmit={(values, dirty) => {
                if (compareValues(values, schedule)) {
                  PatternScheduleModel.update(schedule.id, values)
                  setIsActive(null)
                } else {
                  setIsActive(null)
                }
              }}
            >
              {({ handleSubmit, resetForm }) => (
                <form onSubmit={handleSubmit}>
                  <Paper elevation={4} sx={{ p: 1 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '2rem',
                        alignItems: 'center',
                        '@media (max-width: 600px)': {
                          flexDirection: 'column',
                          gap: '1rem'
                        }
                      }}
                    >
                      <TimeInput
                        field="monday"
                        placeholder="Понедельник"
                        size="small"
                        variant="standard"
                        isEditActive={isActive === index}
                      />
                      <TimeInput
                        field="tuesday"
                        placeholder="Вторник"
                        size="small"
                        variant="standard"
                        isEditActive={isActive === index}
                      />
                      <TimeInput
                        field="wednesday"
                        placeholder="Среда"
                        size="small"
                        variant="standard"
                        isEditActive={isActive === index}
                      />
                      <TimeInput
                        field="thursday"
                        placeholder="Четверг"
                        size="small"
                        variant="standard"
                        isEditActive={isActive === index}
                      />
                      <TimeInput
                        field="friday"
                        placeholder="Пятница"
                        size="small"
                        variant="standard"
                        isEditActive={isActive === index}
                      />
                      <TimeInput
                        field="saturday"
                        placeholder="Суббота"
                        size="small"
                        variant="standard"
                        isEditActive={isActive === index}
                      />

                      <Box sx={{ display: 'flex' }}>
                        {isActive === index ? (
                          <Button type="submit">
                            <GiCheckMark size={25} color="#10B981" />
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault()

                              if (isActive) {
                                toast.info('Сохраните изменения')
                              } else {
                                setIsActive(index)
                              }
                            }}
                          >
                            <FaRegEdit size={25} />
                          </Button>
                        )}

                        {isActive === index ? (
                          <Button
                            onClick={() => {
                              resetForm()

                              setIsActive(null)
                            }}
                          >
                            <TbArrowBackUp size={30} />
                          </Button>
                        ) : (
                          <Button
                            onClick={() => {
                              PatternScheduleModel.remove(schedule.id)
                              setIsActive(null)
                            }}
                          >
                            <MdDeleteForever size={30} color="#922E2E" />
                          </Button>
                        )}
                      </Box>
                    </Box>
                  </Paper>
                </form>
              )}
            </Formik>
          ))}
        </>
      )}
    </Box>
  )
}

export default observer(PatternSchedule)
