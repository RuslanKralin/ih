import * as yup from 'yup'
import { Formik } from 'formik'
import { observer } from 'mobx-react-lite'
import { useEffect, useState } from 'react'
import { Box, Button, Typography } from '@mui/material'

import { FaRegEdit } from 'react-icons/fa'
import { MdDeleteForever } from 'react-icons/md'
import { GiCheckMark } from 'react-icons/gi'

import { commonStringValidation } from 'shared/validations'
import { FormInput, Spinner } from 'shared/ui'

import { GovermentAgencyModel } from './model'

function GovermentAgency() {
  const [isActive, setIsActive] = useState<number | null>(null)

  useEffect(() => {
    GovermentAgencyModel.get()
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
      {GovermentAgencyModel.isAddNote ? (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Formik
            initialValues={{
              city: ''
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              GovermentAgencyModel.create(values.city)
              GovermentAgencyModel.toggleShowAddNote()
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
                  <FormInput field="city" label="Государственный орган" size="small" />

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
          onClick={() => GovermentAgencyModel.toggleShowAddNote()}
          variant="contained"
          size="small"
          sx={{ maxWidth: '8rem', minWidth: '8rem', alignSelf: 'end', height: '2.5rem' }}
        >
          Добавить
        </Button>
      )}

      {GovermentAgencyModel.loading.has ? (
        <Spinner />
      ) : (
        <>
          {GovermentAgencyModel.govBodiesData.map((gov) => (
            <Formik
              key={gov.id}
              initialValues={{
                city: gov.name
              }}
              validationSchema={validationSchema}
              onSubmit={(values) => {
                setIsActive(null)

                gov.name !== values.city.trim() &&
                  GovermentAgencyModel.update(gov.id, values.city.trim())
              }}
            >
              {({ handleSubmit, errors }) => (
                <form onSubmit={handleSubmit}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                    <FormInput
                      variant="standard"
                      field="city"
                      isEditActive={isActive === gov.id}
                      size="small"
                    />

                    <Box sx={{ display: 'flex' }}>
                      {isActive === gov.id ? (
                        <Button type="submit">
                          <GiCheckMark size={25} color="#10B981" />
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault()
                            setIsActive(gov.id)
                          }}
                        >
                          <FaRegEdit size={25} />
                        </Button>
                      )}

                      <Button onClick={() => GovermentAgencyModel.remove(gov.id)}>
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

export default observer(GovermentAgency)
