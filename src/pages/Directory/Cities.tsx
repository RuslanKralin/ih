import * as yup from 'yup'
import { Formik } from 'formik'
import { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Box, Button, Typography } from '@mui/material'

import { FormInput, Spinner } from 'shared/ui'
import { FaRegEdit } from 'react-icons/fa'
import { MdDeleteForever } from 'react-icons/md'
import { GiCheckMark } from 'react-icons/gi'

import { commonStringValidation } from 'shared/validations'

import { CitiesModel } from './model'

function Cities() {
  const [isActive, setIsActive] = useState<number | null>(null)

  useEffect(() => {
    CitiesModel.get()
  }, [])

  const validationSchema = yup.object().shape({
    city: commonStringValidation()
  })

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Название
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Действия
        </Typography>
      </Box>
      {CitiesModel.isAddNote ? (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Formik
            initialValues={{
              city: ''
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              CitiesModel.create(values.city)
              CitiesModel.toggleShowAddNote()
            }}
          >
            {({ handleSubmit, errors }) => (
              <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '2rem'
                  }}
                >
                  <FormInput field="city" label="Город" size="small" />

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
          onClick={() => CitiesModel.toggleShowAddNote()}
          variant="contained"
          size="small"
          sx={{ maxWidth: '8rem', minWidth: '8rem', alignSelf: 'end', height: '2.5rem' }}
        >
          Добавить
        </Button>
      )}

      {CitiesModel.loading.has ? (
        <Spinner />
      ) : (
        <>
          {CitiesModel.citiesData.map((city) => (
            <Formik
              key={city.id}
              initialValues={{
                city: city.name
              }}
              validationSchema={validationSchema}
              onSubmit={(values) => {
                setIsActive(null)

                city.name !== values.city.trim() && CitiesModel.update(city.id, values.city.trim())
              }}
            >
              {({ handleSubmit }) => (
                <form onSubmit={handleSubmit}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                    <FormInput
                      variant="standard"
                      field="city"
                      isEditActive={isActive === city.id}
                      size="small"
                    />

                    <Box sx={{ display: 'flex' }}>
                      {isActive === city.id ? (
                        <Button type="submit">
                          <GiCheckMark size={25} color="#10B981" />
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault()
                            setIsActive(city.id)
                          }}
                        >
                          <FaRegEdit size={25} />
                        </Button>
                      )}

                      <Button onClick={() => CitiesModel.remove(city.id)}>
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

export default observer(Cities)
