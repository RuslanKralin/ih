import * as yup from 'yup'
import { Formik } from 'formik'
import { observer } from 'mobx-react-lite'
import { useEffect, useState } from 'react'
import { Box, Button, Typography } from '@mui/material'
import { FaRegEdit } from 'react-icons/fa'
import { GiCheckMark } from 'react-icons/gi'
import { MdDeleteForever } from 'react-icons/md'

import * as KnowledgeLevelAPI from 'services/api/knowledgeLevel'
import { commonStringValidation } from 'shared/validations'
import { FormInput, Spinner } from 'shared/ui'

import { KnowledgeLevelModel } from './model'

function KnowledgeLevel() {
  const [isActive, setIsActive] = useState<number | null>(null)

  useEffect(() => {
    KnowledgeLevelModel.get()
  }, [])

  const validationSchema = yup.object().shape({
    short_name: commonStringValidation(1),
    description: commonStringValidation(1, 40),
    cef: commonStringValidation()
  })

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Краткое описание
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Полное описание
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          CEF
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Действия
        </Typography>
      </Box>
      {KnowledgeLevelModel.isAddNote ? (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Formik
            initialValues={{
              short_name: '',
              description: '',
              cef: ''
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              KnowledgeLevelModel.create(values.short_name, values.description, values.cef)
              KnowledgeLevelModel.toggleShowAddNote()
            }}
          >
            {({ handleSubmit }) => (
              <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '2rem'
                  }}
                >
                  <FormInput field="short_name" label="Краткое описание" size="small" />

                  <FormInput field="description" label="Полное описание" size="small" />
                  <FormInput field="cef" label="Адрес" size="small" />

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
          onClick={() => KnowledgeLevelModel.toggleShowAddNote()}
          variant="contained"
          size="small"
          sx={{ maxWidth: '8rem', minWidth: '8rem', alignSelf: 'end', height: '2.5rem' }}
        >
          Добавить
        </Button>
      )}

      {KnowledgeLevelModel.loading.has ? (
        <Spinner />
      ) : (
        <>
          {KnowledgeLevelModel.KnowledgeLevelData.map((level, index) => (
            <Formik
              key={level.id}
              initialValues={{
                short_name: level.short_name,
                description: level.description,
                cef: level.cef
              }}
              validationSchema={validationSchema}
              onSubmit={(values) => {
                setIsActive(null)
                KnowledgeLevelModel.update({
                  id: level.id,
                  short_name: values.short_name,
                  description: values.description,
                  cef: values.cef
                })
              }}
            >
              {({ handleSubmit, errors }) => (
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
                      field="short_name"
                      size="small"
                      variant="standard"
                      isEditActive={isActive === index}
                    />

                    <FormInput
                      field="description"
                      size="small"
                      variant="standard"
                      isEditActive={isActive === index}
                    />
                    <FormInput
                      field="cef"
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
                        onClick={async () => {
                          try {
                            await KnowledgeLevelAPI.remove(level.id)
                            window.location.reload()
                          } catch (error) {
                            console.error('Error deleting knowledge level:', error)
                          }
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

export default observer(KnowledgeLevel)
