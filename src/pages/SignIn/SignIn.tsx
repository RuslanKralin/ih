import { useState } from 'react'
import * as yup from 'yup'
import { Formik } from 'formik'
import { Button, Stack, Typography, Box, Container, Paper, CircularProgress } from '@mui/material'
import { observer } from 'mobx-react-lite'

import { FormInput } from 'shared/ui'
import { useRootStore } from 'stores'
import { showErrorsToasts } from 'shared/consts'
import { emailValidation, passwordValidation } from 'shared/validations'
import logo from 'shared/assets/icons/Logo.svg'

import s from './Styles.module.scss'

function SignIn() {
  const [isLoading, setIsLoading] = useState(false)
  const { authorization } = useRootStore()

  const validationSchema = yup.object().shape({
    email: emailValidation(),
    password: passwordValidation()
  })

  return (
    <Box
      sx={{
        background: () =>
          `linear-gradient(45deg, rgba(14, 19, 32) 30%, rgba(37, 69, 125, 1) 80%, rgba(3, 175, 213, 1) 100%)`,
        
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          height: '125vh',
          display: 'flex',
          alignItems: 'center',
          flexDirection: 'column',
          gap: 15,
          '@media (max-width: 600px)': {
            gap: 8
          }
        }}
      >
        <img src={logo} className={s.logo} alt="Logo" />

        <Box
          sx={{
            width: '50%',
            '@media (max-width: 990px)': {
              width: '90%'
            }
          }}
        >
          <Paper
            elevation={16}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              p: 3
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }} mb={3}>
              <Typography variant="h5">Вход</Typography>
            </Box>
            <Formik
              initialValues={{
                email: '',
                password: ''
              }}
              validationSchema={validationSchema}
              onSubmit={async (values) => {
                try {
                  setIsLoading(true)

                  await authorization.signIn(values)
                } catch (err) {
                  showErrorsToasts(err)
                } finally {
                  setIsLoading(false)
                }
              }}
            >
              {({ handleSubmit }) => (
                <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                  <Stack justifyContent="center" spacing={2}>
                    <FormInput field="email" label="Логин" />
                    <FormInput field="password" label="Пароль" type="password" />

                    <Button
                      variant="contained"
                      type="submit"
                      sx={{ bgcolor: ({ palette }) => palette.primary.main }}
                    >
                      {isLoading ? <CircularProgress color="inherit" /> : 'Войти'}
                    </Button>
                  </Stack>
                </form>
              )}
            </Formik>
          </Paper>
        </Box>
      </Container>
    </Box>
  )
}

export default observer(SignIn)
