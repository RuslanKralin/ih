import { useFormikContext } from 'formik'
import { observer } from 'mobx-react-lite'
import { Box, Button, Paper, TextField, Typography } from '@mui/material'
import { useState, useEffect } from 'react'
import { MdDeleteForever } from 'react-icons/md'

import { FormInput } from 'shared/ui'
import { Phone } from 'shared/types'

import { StudentModel } from '../../model'

function Contacts() {
  const { values, setFieldValue } = useFormikContext()

  const [localPhones, setLocalPhones] = useState<Phone[]>([])
  const [theme, setTheme] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const phonesCopy = StudentModel.phones.map((phone) => ({ ...phone }))
    setLocalPhones(phonesCopy)

    phonesCopy.forEach((phone, index) => {
      setFieldValue(`additional_phone_${index}`, phone.number)
      setFieldValue(`additional_contact_person_${index}`, phone.owner)
    })
  }, [StudentModel.phones, setFieldValue])

  const handleFieldChange =
    (index: number, field: 'number' | 'owner') =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value

      if (localPhones[index]) {
        const updatedPhone = { ...localPhones[index], [field]: value }

        const updatedPhones = [...localPhones]
        updatedPhones[index] = updatedPhone

        setLocalPhones(updatedPhones)

        setFieldValue(`phones`, updatedPhones)
      }
    }

  const handleAddContact = () => {
    const newPhone = { number: '', owner: '', student: StudentModel.id }
    const updatedPhones = [newPhone, ...localPhones]

    setLocalPhones(updatedPhones)

    updatedPhones.forEach((phone, index) => {
      setFieldValue(`additional_phone_${index}`, phone.number)
      setFieldValue(`additional_contact_person_${index}`, phone.owner)
    })

    setFieldValue('phones', updatedPhones)
  }

  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Paper
          elevation={8}
          sx={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}
        >
          <Box sx={{ display: 'flex', gap: '1rem' }}>
            <FormInput
              field="email"
              isEditActive={StudentModel.isEdit}
              label="Email"
              size="small"
            />{' '}
          </Box>
          <Box
            sx={{
              display: 'flex',
              gap: '1rem',
              width: '100%',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <TextField
              label="Тема"
              size="small"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              sx={{ width: '60%' }}
            />
            <TextField
              label="Сообщение"
              size="small"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              sx={{ width: '100%' }}
            />
            <Button
              onClick={() =>
                StudentModel.sendEmail({
                  email: StudentModel.email,
                  theme,
                  message
                })
              }
              variant="contained"
              sx={{ width: '40%' }}
            >
              отправить
            </Button>
          </Box>
        </Paper>

        <Paper
          elevation={8}
          sx={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '2rem' }}
        >
          <Box sx={{ display: 'flex', position: 'relative', alignItems: 'center', py: 2 }}>
            <Typography sx={{ fontSize: '1.5rem', textAlign: 'center', width: '100%' }}>
              Телефоны
            </Typography>
            <Button
              disabled={!StudentModel.isEdit}
              onClick={handleAddContact}
              variant="contained"
              size="small"
              sx={{
                maxWidth: '8rem',
                minWidth: '8rem',
                height: '3rem',
                position: 'absolute',
                right: 0
              }}
            >
              Добавить поле
            </Button>
          </Box>
          {localPhones.length > 0 ? (
            localPhones.map((phone, index) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  alignItems: 'center'
                }}
              >
                <FormInput
                  field={`additional_phone_${index}`}
                  isEditActive={StudentModel.isEdit}
                  label="Номер телефона"
                  size="small"
                  onChange={handleFieldChange(index, 'number')}
                />{' '}
                <FormInput
                  field={`additional_contact_person_${index}`}
                  isEditActive={StudentModel.isEdit}
                  label="Контактное лицо"
                  size="small"
                  onChange={handleFieldChange(index, 'owner')}
                />{' '}
                <Button
                  disabled={!StudentModel.isEdit}
                  sx={{ opacity: StudentModel.isEdit ? 1 : 0.5 }}
                  onClick={() => {
                    const phoneToRemove = localPhones[index]

                    if (phoneToRemove.id) {
                      StudentModel.removePhone(phoneToRemove.id)
                    }

                    const newPhones = localPhones.filter((_, i) => i !== index)
                    setLocalPhones(newPhones)

                    localPhones.forEach((_, idx) => {
                      setFieldValue(`additional_phone_${idx}`, '')
                      setFieldValue(`additional_contact_person_${idx}`, '')
                    })

                    newPhones.forEach((phone, idx) => {
                      setFieldValue(`additional_phone_${idx}`, phone.number)
                      setFieldValue(`additional_contact_person_${idx}`, phone.owner)
                    })

                    setFieldValue('phones', newPhones)
                  }}
                >
                  <MdDeleteForever size={30} color="#922E2E" />
                </Button>
              </Box>
            ))
          ) : (
            <Box sx={{ display: 'flex', position: 'relative', alignItems: 'center', py: 2 }}>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ width: '100%', textAlign: 'center' }}
              >
                Информации о телефонах нет
              </Typography>
            </Box>
          )}
        </Paper>
      </Box>
    </>
  )
}

export default observer(Contacts)
