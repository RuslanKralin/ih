import * as yup from 'yup'
import { Formik } from 'formik'
import { useEffect, useMemo, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useParams } from 'react-router-dom'
import { Box, Button } from '@mui/material'

import { PageHeader } from 'widgets'
import { commonStringValidation, emailValidation } from 'shared/validations'
import { ROUTES } from 'shared/consts'
import { fullName } from 'shared/helpers'
import { Fallback } from 'shared/ui'
import { UpdateTeacherDTO } from 'shared/types'

import { CustomTabPanel } from './ui'
import { TeacherInfo } from './ui/TabPanelItems'
import { TeacherModel } from './model'

function Teacher() {
  const { id } = useParams()
  const validationSchema = useMemo(
    () =>
      yup.object().shape({
        name_ru: commonStringValidation(2, 50),
        surname_ru: commonStringValidation(2, 50),
        middle_ru: commonStringValidation(2, 50),
        name_en: commonStringValidation(2, 50),
        surname_en: commonStringValidation(2, 50),
        middle_en: commonStringValidation(2, 50),
        email: emailValidation(),
        phone: commonStringValidation(7, 50),
        skype: commonStringValidation(5, 50),
        notice: commonStringValidation(2, 500),
        level: commonStringValidation(1, 50)
      }),
    []
  )

  useEffect(() => {
    TeacherModel.get(Number(id))
  }, [id])

  if (TeacherModel.loading.has) {
    return <Fallback />
  }

  const EditButtons = observer(() => {
    return (
      <Button
        type="submit"
        sx={{
          height: 'fit-content'
        }}
        variant="contained"
        color="secondary"
      >
        Сохранить
      </Button>
    )
  })

  return (
    <Box sx={{ width: '100%' }}>
      <Formik
        initialValues={{
          name_ru: TeacherModel.name_ru,
          surname_ru: TeacherModel.surname_ru,
          middle_ru: TeacherModel.middle_ru,
          name_en: TeacherModel.name_en,
          surname_en: TeacherModel.surname_en,
          middle_en: TeacherModel.middle_en,

          notice: TeacherModel.notice,
          is_active: TeacherModel.is_active,
          is_native: TeacherModel.is_native,

          can_children: TeacherModel.can_children,
          can_test: TeacherModel.can_test,
          can_ielts: TeacherModel.can_ielts,
          level: TeacherModel.level?.id,

          phone: TeacherModel.phone,
          email: TeacherModel.email,
          skype: TeacherModel.skype || ''
        }}
        validationSchema={validationSchema}
        onSubmit={async (values: any) => {
          const teacherData: UpdateTeacherDTO = {
            name_ru: values.name_ru,
            surname_ru: values.surname_ru,
            middle_ru: values.middle_ru,
            name_en: values.name_en,
            surname_en: values.surname_en,
            middle_en: values.middle_en,
            notice: values.notice,
            is_active: values.is_active,
            is_native: values.is_native,
            can_children: values.can_children,
            can_test: values.can_test,
            can_ielts: values.can_ielts,
            level: values.level,
            phone: values.phone,
            email: values.email,
            skype: values.skype || ''
          }

          await TeacherModel.update(Number(id), teacherData)
        }}
      >
        {({ values }) => (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const teacherData: UpdateTeacherDTO = {
                name_ru: values.name_ru,
                surname_ru: values.surname_ru,
                middle_ru: values.middle_ru,
                name_en: values.name_en,
                surname_en: values.surname_en,
                middle_en: values.middle_en,
                notice: values.notice,
                is_active: values.is_active,
                is_native: values.is_native,
                can_children: values.can_children,
                can_test: values.can_test,
                can_ielts: values.can_ielts,
                level: values.level || null,
                phone: values.phone,
                email: values.email,
                skype: values.skype || ''
              }

              TeacherModel.update(Number(id), teacherData)
            }}
            style={{ width: '100%' }}
          >
            <PageHeader
              pageName="Преподаватель"
              breadcrumbs={[
                { text: 'Главная страница', to: ROUTES.DEFAULT },
                { text: 'Преподаватели', to: ROUTES.TEACHERS }
              ]}
            >
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: '2rem', gap: '2rem' }}>
                <EditButtons />

                <Button
                  onClick={() => window.print()}
                  sx={{ height: 'fit-content' }}
                  variant="contained"
                  color="primary"
                >
                  Печать
                </Button>
              </Box>
            </PageHeader>

            <>
              <TeacherInfo
                isActive={TeacherModel.is_active}
                email={TeacherModel.email}
                fullName={fullName(
                  TeacherModel.name_ru,
                  TeacherModel.surname_ru,
                  TeacherModel.middle_ru
                )}
              />
              <CustomTabPanel />
            </>
          </form>
        )}
      </Formik>
    </Box>
  )
}

export default observer(Teacher)
