import React, { useMemo, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useParams } from 'react-router-dom'
import { Formik } from 'formik'
import * as yup from 'yup'
import { FiPaperclip } from 'react-icons/fi'
import { Box, Button, Chip, Stack, Typography } from '@mui/material'

import { commonStringValidation } from 'shared/validations'
import { HomeWorkBase } from 'shared/types'
import { FormInput, FormTimePicker } from 'shared/ui'
import { GradebookModel, HomeWorksModel } from 'pages/Gradebook/model'

function CreateHomeWorkForm() {
  const { id } = useParams()

  const fileInputRef = useRef<HTMLInputElement>(null)

  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  const validationSchema = useMemo(
    () =>
      yup.object().shape({
        date: yup.date().typeError('Please enter a valid date').required('Введите дату'),
        information: commonStringValidation(3, 200)
      }),
    []
  )

  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files && files.length > 0) {
      const fileList = Array.from(files)
      setSelectedFiles((prev) => [...prev, ...fileList])

      HomeWorksModel.fileModel.addFiles(fileList)
    }
  }

  const handleRemoveFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index)
    setSelectedFiles(newFiles)

    HomeWorksModel.fileModel.removeFile(index)
  }
  return (
    <Formik
      initialValues={{
        date: null,
        information: '',
        semester: Number(id)
      }}
      validationSchema={validationSchema}
      onSubmit={async (values: HomeWorkBase) => {
        await HomeWorksModel.post(values, selectedFiles)
        await HomeWorksModel.getListHomeWork(Number(values.semester))
        GradebookModel.toggleShowModalAddNewHomeWork()

        setSelectedFiles([])
      }}
    >
      {({ handleSubmit }) => (
        <form onSubmit={handleSubmit}>
          <Stack direction="column" spacing={2} sx={{ py: 3, px: 2 }}>
            <FormTimePicker field="date" label="Дата" />
            <FormInput field="information" />
            {selectedFiles.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, width: '100%' }}>
                  {selectedFiles.length > 0 && (
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body1" sx={{ mb: 1 }}>
                        Выбранные файлы:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {selectedFiles.map((file, index) => (
                          <Chip
                            key={index}
                            label={file.name}
                            onDelete={() => handleRemoveFile(index)}
                            variant="outlined"
                          />
                        ))}
                      </Box>
                    </Box>
                  )}
                </Box>
              </Box>
            )}
            <Box sx={{ display: 'flex', gap: '1rem' }}>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileChange}
                multiple
              />
              <Button
                size="small"
                startIcon={<FiPaperclip />}
                onClick={handleButtonClick}
                variant="contained"
                color="info"
                fullWidth
              >
                Прикрепить файл
              </Button>
              <Button size="small" type="submit" onClick={() => {}} variant="contained" fullWidth>
                Сохранить
              </Button>
            </Box>
          </Stack>
        </form>
      )}
    </Formik>
  )
}

export default observer(CreateHomeWorkForm)
