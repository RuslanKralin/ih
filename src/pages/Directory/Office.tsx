import * as yup from 'yup'
import { Formik } from 'formik'
import { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Box, Button, Typography } from '@mui/material'

import { GiCheckMark } from 'react-icons/gi'
import { FaRegEdit } from 'react-icons/fa'
import { MdDeleteForever } from 'react-icons/md'

import { commonStringValidation } from 'shared/validations'
import { FormInput, FormSelect, Spinner } from 'shared/ui'

import { OfficeModel } from './model'

function Office() {
  const [isActive, setIsActive] = useState<number | null>(null)

  useEffect(() => {
    OfficeModel.get()
  }, [])

  const validationSchema = yup.object().shape({
    city: commonStringValidation(1, 200),
    address: commonStringValidation(5, 40)
  })

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Город
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Адрес
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Действия
        </Typography>
      </Box>
      {OfficeModel.isAddNote ? (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Formik
            initialValues={{
              city: '',
              address: ''
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              OfficeModel.create({ address: values.address, city_id: Number(values.city) })

              OfficeModel.toggleShowAddNote()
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
                  <FormSelect
                    field="city"
                    label="Город"
                    options={Object.fromEntries(
                      OfficeModel.citiesData.map((data) => [String(data.id), data.name])
                    )}
                    size="small"
                  />

                  <FormInput field="address" label="Адрес" size="small" />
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
          onClick={() => OfficeModel.toggleShowAddNote()}
          variant="contained"
          size="small"
          sx={{ maxWidth: '8rem', minWidth: '8rem', alignSelf: 'end', height: '2.5rem' }}
        >
          Добавить
        </Button>
      )}

      {OfficeModel.loading.has ? (
        <Spinner />
      ) : (
        <>
          {OfficeModel.officeData.map((office, index) => (
            <Formik
              key={office.id}
              initialValues={{
                city: office.city_id,
                address: office.address
              }}
              validationSchema={validationSchema}
              onSubmit={(values) => {
                setIsActive(null)
                OfficeModel.update({
                  id: office.id,
                  city_id: Number(values.city),
                  address: values.address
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
                    <FormSelect
                      variant="standard"
                      disabled={isActive !== index}
                      field="city"
                      options={Object.fromEntries(
                        OfficeModel.citiesData.map((data) => [String(data.id), data.name])
                      )}
                      size="small"
                      sx={{
                        '& .MuiInputBase-input.Mui-disabled': {
                          WebkitTextFillColor: '#000000'
                        }
                      }}
                    />

                    <FormInput
                      field="address"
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
                            setIsActive(index)
                          }}
                        >
                          <FaRegEdit size={25} />
                        </Button>
                      )}

                      <Button
                        onClick={() => {
                          OfficeModel.remove(office.id)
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

export default observer(Office)
