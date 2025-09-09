import * as yup from 'yup'
import { Formik } from 'formik'
import { useEffect, useState } from 'react'
import { Box, Button, Paper, Stack, Typography } from '@mui/material'
import { observer } from 'mobx-react-lite'
import { GiCheckMark } from 'react-icons/gi'
import { FaRegEdit } from 'react-icons/fa'
import { MdDeleteForever } from 'react-icons/md'

import { PageHeader } from 'widgets'
import { ROUTES } from 'shared/consts'
import { Fallback, FormInput, FormSelect } from 'shared/ui'
import { emailValidation, passwordValidation } from 'shared/validations'

import { RoleManagmentModel } from './model'

function RoleManagement() {
  const [isEditActive, setIsEditActive] = useState<number | null>(null)

  useEffect(() => {
    RoleManagmentModel.get()

    return () => {
      RoleManagmentModel.clear()
    }
  }, [])

  const createValidationSchema = yup.object().shape({
    email: emailValidation(),
    password: passwordValidation(),
    user_type: yup.string().required('Обязательное поле')
  })

  const editValidationSchema = yup.object().shape({
    email: emailValidation(),
    user_type: yup.string().required('Обязательное поле')
  })

  if (RoleManagmentModel.loading.has) {
    return <Fallback />
  }

  return (
    <Box>
      <PageHeader
        pageName="Роли"
        breadcrumbs={[
          { text: 'Главная страница', to: ROUTES.DEFAULT },
          { text: 'Роли', to: ROUTES.ROLE_MANAGEMENT }
        ]}
      />

      <Stack gap={2}>
        <Formik
          initialValues={{
            email: '',
            password: '',
            user_type: 'admin'
          }}
          validationSchema={createValidationSchema}
          onSubmit={(values) => {
            RoleManagmentModel.create(values)
          }}
        >
          {({ handleSubmit }) => (
            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,

                  '@media (max-width: 600px)': {
                    flexDirection: 'column',
                    gap: 2,
                    mb: 4,
                    border: '1px solid #ccc',
                    padding: 2
                  }
                }}
              >
                <FormInput field="email" label="Почта" size="small" />
                <FormInput field="password" label="Пароль" type="password" size="small" />
                <FormSelect
                  field="user_type"
                  label="Роль"
                  options={{
                    admin: 'Администратор',
                    head_teacher: 'Завуч',
                    bookkeeper: 'Бухгалтер',
                    staff: 'Сотрудник',
                    user: 'Пользователь'
                  }}
                  size="small"
                />

                <Button
                  variant="contained"
                  type="submit"
                  sx={{
                    bgcolor: ({ palette }) => palette.primary.main,
                    minWidth: '10%',
                    '@media (max-width: 700px)': {
                      minWidth: '20%'
                    },
                    '@media (max-width: 600px)': {
                      minWidth: '100%'
                    }
                  }}
                >
                  Создать
                </Button>
              </Box>
            </form>
          )}
        </Formik>

        <Paper elevation={3} sx={{ p: 2 }}>
          <Typography variant="h5" sx={{ color: ({ palette }) => palette.primary.main }}>
            Аккаунты:
          </Typography>

          {RoleManagmentModel.accounts.map((account, index) => (
            <Formik
              key={account.id}
              initialValues={{
                email: account.email,
                user_type: account.user_type
              }}
              validationSchema={editValidationSchema}
              onSubmit={(values) => {
                setIsEditActive(null)
                RoleManagmentModel.update(account.id, values)
              }}
            >
              {({ handleSubmit }) => (
                <form onSubmit={handleSubmit}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '2rem',
                      alignItems: 'center',
                      mb: 2,
                      '@media (max-width: 600px)': {
                        flexDirection: 'column',
                        gap: 2,
                        mb: 4,
                        borderBottom: '1px solid #e0e0e0'
                      }
                    }}
                  >
                    <FormInput field="email" size="small" isEditActive={isEditActive === index} />

                    <FormSelect
                      field="user_type"
                      label="Роль"
                      options={{
                        admin: 'Администратор',
                        head_teacher: 'Завуч',
                        bookkeeper: 'Бухгалтер',
                        staff: 'Сотрудник',
                        user: 'Пользователь'
                      }}
                      disabled={isEditActive !== index}
                      size="small"
                    />

                    <Box sx={{ display: 'flex' }}>
                      {isEditActive === index ? (
                        <Button type="submit">
                          <GiCheckMark size={25} color="#10B981" />
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault()
                            setIsEditActive(index)
                          }}
                        >
                          <FaRegEdit size={25} />
                        </Button>
                      )}

                      <Button
                        onClick={() => {
                          RoleManagmentModel.remove(account.id)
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
        </Paper>
      </Stack>
    </Box>
  )
}

export default observer(RoleManagement)
