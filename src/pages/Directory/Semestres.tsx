import React, { useEffect, useState } from 'react'
import * as yup from 'yup'
import { Formik } from 'formik'
import { Box, Button, Typography } from '@mui/material'
import { observer } from 'mobx-react-lite'
import { FaRegEdit } from 'react-icons/fa'
import { MdDeleteForever } from 'react-icons/md'
import { GiCheckMark } from 'react-icons/gi'

import { commonStringValidation } from 'shared/validations'
import { FormInput, FormSelect, Spinner } from 'shared/ui'

import { PatternSemesterModel } from './model'
import { russianWeekDays } from 'shared/consts'

interface Semestr {
  currentCodeNumber: number | null
  nextCodeNumber: number | null
  shortDesc: string
  start: string
  finish: string
  payTime: string
  price: number | null
  classesCounter: number | null
  changeLevel: number | null // но это не точно
  actions: React.ReactNode
}

const editButton = () => (
  <Box sx={{ display: 'flex' }}>
    <Button type="button">
      <FaRegEdit size={25} />
    </Button>
    <Button type="submit">
      <GiCheckMark size={25} color="#10B981" />
    </Button>
    <Button>
      <MdDeleteForever size={30} color="#922E2E" />
    </Button>
  </Box>
)

function Semestres() {
  const [isActive, setIsActive] = useState<number | null>(null)

  useEffect(() => {
    PatternSemesterModel.get()
  }, [])

  const validationSchema = yup.object().shape({
    price: yup.number().required('Цена обязательна'),
    max_count: yup.number().required('Максимальное количество учеников обязательна')
  })

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Краткое описание
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Цена
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Количество учеников
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Действия
        </Typography>
      </Box>
      {PatternSemesterModel.isAddNote ? (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Formik
            initialValues={{
              description: '',
              price: '',
              max_count: ''
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              PatternSemesterModel.create({
                description: values.description,
                price: Number(values.price),
                max_count: Number(values.max_count)
              })

              PatternSemesterModel.toggleShowAddNote()
            }}
          >
            {({ handleSubmit }) => (
              <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '1rem'
                  }}
                >
                  <FormInput field="description" label="Краткое описание" size="small" />

                  <FormInput field="price" label="Цена" size="small" />

                  <FormInput
                    field="max_count"
                    label="Максимальное количество учеников"
                    size="small"
                  />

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
          onClick={() => PatternSemesterModel.toggleShowAddNote()}
          variant="contained"
          size="small"
          sx={{ maxWidth: '8rem', minWidth: '8rem', alignSelf: 'end', height: '2.5rem' }}
        >
          Добавить
        </Button>
      )}

      {PatternSemesterModel.loading.has ? (
        <Spinner />
      ) : (
        <>
          {PatternSemesterModel.patternSemesters.map((patternSemester, index) => (
            <Formik
              key={patternSemester.id}
              initialValues={{
                description: patternSemester.description,
                price: patternSemester.price,
                max_count: patternSemester.max_count
              }}
              validationSchema={validationSchema}
              onSubmit={(values) => {
                setIsActive(null)
                PatternSemesterModel.update(patternSemester.id, {
                  description: values.description,
                  price: Number(values.price),
                  max_count: Number(values.max_count)
                })
              }}
            >
              {({ handleSubmit }) => (
                <form onSubmit={handleSubmit}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '2rem',
                      alignItems: 'center'
                    }}
                  >
                    <FormInput
                      field="description"
                      size="small"
                      isEditActive={isActive === index}
                      variant="standard"
                    />
                    <FormInput
                      field="price"
                      size="small"
                      isEditActive={isActive === index}
                      variant="standard"
                    />

                    <FormInput
                      field="max_count"
                      size="small"
                      isEditActive={isActive === index}
                      variant="standard"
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
                            setIsActive(index)
                          }}
                        >
                          <FaRegEdit size={25} />
                        </Button>
                      )}

                      <Button
                        onClick={() => {
                          PatternSemesterModel.remove(patternSemester.id)
                        }}
                      >
                        <MdDeleteForever size={30} color="#922E2E" />
                      </Button>
                    </Box>
                  </Box>
                </form>
              )}
            </Formik>
          ))}
        </>
      )}
    </Box>
  )
}

export default observer(Semestres)
