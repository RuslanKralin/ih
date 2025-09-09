import * as yup from 'yup'
import { Formik } from 'formik'
import { observer } from 'mobx-react-lite'
import { useEffect, useState } from 'react'
import { Box, Button, Typography } from '@mui/material'
import { FaRegEdit } from 'react-icons/fa'
import { GiCheckMark } from 'react-icons/gi'
import { MdDeleteForever } from 'react-icons/md'

import { commonStringValidation } from 'shared/validations'
import { FormInput, FormSelect, Spinner } from 'shared/ui'

import { GroupsModel } from './model'

function Groups() {
  const [isActive, setIsActive] = useState<number | null>(null)

  useEffect(() => {
    GroupsModel.get()
  }, [])

  const validationSchema = yup.object().shape({
    name: commonStringValidation(1),
    level_knowledge: yup.number().required()
  })

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Название
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Краткое описание
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Уровень знаний
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Следующий уровень знаний
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Действия
        </Typography>
      </Box>
      {GroupsModel.isAddNote ? (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Formik
            initialValues={{
              name: '',
              notice: '',
              level_knowledge: 0,
              next_level_knowledge: 0
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              GroupsModel.create({
                name: values.name,
                notice: values.notice,
                level_knowledge: values.level_knowledge,
                next_level_knowledge:
                  +values.next_level_knowledge === 0 ? null : +values.next_level_knowledge
              })

              GroupsModel.toggleShowAddNote()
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
                  <FormInput field="name" label="Название" size="small" />

                  <FormInput field="notice" label="Краткое описание" size="small" />
                  <FormSelect
                    field="level_knowledge"
                    label="Уровень знаний"
                    options={GroupsModel.KnowledgeLevelData.reduce(
                      (acc, item) => ({
                        ...acc,
                        [item.id]: item.short_name
                      }),
                      {}
                    )}
                    size="small"
                  />

                  <FormSelect
                    field="next_level_knowledge"
                    label="Следующий уровень знаний"
                    options={GroupsModel.KnowledgeLevelData.reduce(
                      (acc, item) => ({
                        ...acc,
                        [item.id]: item.short_name
                      }),
                      {}
                    )}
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
          onClick={() => GroupsModel.toggleShowAddNote()}
          variant="contained"
          size="small"
          sx={{ maxWidth: '8rem', minWidth: '8rem', alignSelf: 'end', height: '2.5rem' }}
        >
          Добавить
        </Button>
      )}

      {GroupsModel.loading.has ? (
        <Spinner />
      ) : (
        <>
          {GroupsModel.GroupsData.map((level, index) => (
            <Formik
              key={level.id}
              initialValues={{
                name: level.name,
                notice: level.notice,
                level_knowledge: level.level_knowledge?.id || 0,
                next_level_knowledge: level.next_level_knowledge?.id || 0
              }}
              validationSchema={validationSchema}
              onSubmit={(values) => {
                setIsActive(null)

                console.log(values)

                GroupsModel.update(level.id, {
                  name: values.name,
                  notice: values.notice,
                  level_knowledge: values.level_knowledge,
                  next_level_knowledge: null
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
                      field="name"
                      size="small"
                      variant="standard"
                      isEditActive={isActive === index}
                    />

                    <FormInput
                      field="notice"
                      size="small"
                      variant="standard"
                      isEditActive={isActive === index}
                    />
                    <FormSelect
                      field="level_knowledge"
                      size="small"
                      variant="standard"
                      options={GroupsModel.KnowledgeLevelData.reduce(
                        (acc, item) => ({
                          ...acc,
                          [item.id]: item.short_name
                        }),
                        {}
                      )}
                      disabled={isActive !== index}
                    />

                    <FormSelect
                      field="next_level_knowledge"
                      size="small"
                      variant="standard"
                      options={GroupsModel.KnowledgeLevelData.reduce(
                        (acc, item) => ({
                          ...acc,
                          [item.id]: item.short_name
                        }),
                        {}
                      )}
                      disabled={isActive !== index}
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
                            await GroupsModel.remove(level.id)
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

export default observer(Groups)
