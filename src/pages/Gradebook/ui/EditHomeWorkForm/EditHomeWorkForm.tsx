import { observer } from 'mobx-react-lite'
import { Formik } from 'formik'
import * as yup from 'yup'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { FiPaperclip } from 'react-icons/fi'
import { useParams } from 'react-router-dom'
import dayjs from 'dayjs'
import { Box, Button, Chip, Stack, Typography } from '@mui/material'

import { commonStringValidation } from 'shared/validations'
import { HomeWorksModel } from 'pages/Gradebook/model'
import { HomeWork, HomeWorkFile } from 'shared/types'
import { FormInput, FormTimePicker, Spinner } from 'shared/ui'
import { HomeWorkFiles } from '../HomeWorkFiles'

function EditHomeWorkForm() {
  const { id } = useParams()

  const fileInputRef = useRef<HTMLInputElement>(null)

  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  const validationSchema = useMemo(
    () =>
      yup.object().shape({
        date: yup.date(),
        information: commonStringValidation(3, 200)
      }),
    []
  )
  useEffect(() => {
    HomeWorksModel.getHomeWorkById(Number(id))
  }, [])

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
    }
  }

  const handleRemoveFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index)
    setSelectedFiles(newFiles)
  }

  return (
    <>
      {HomeWorksModel.loading.has ? (
        <Spinner />
      ) : (
        <Formik
          initialValues={{
            id: HomeWorksModel.homeWork ? HomeWorksModel.homeWork.id : 0,
            date: HomeWorksModel.homeWork ? dayjs(HomeWorksModel.homeWork.date) : null,
            information: HomeWorksModel.homeWork ? HomeWorksModel.homeWork.information : '',
            semester: Number(id)
          }}
          validationSchema={validationSchema}
          onSubmit={async (values: HomeWork) => {
            await HomeWorksModel.update(values)

            // Загрузка файлов при редактировании
            if (selectedFiles.length > 0) {
              const homeWorkId = HomeWorksModel.homeWork?.id
              if (homeWorkId) {
                // Загружаем каждый файл отдельно
                for (const file of selectedFiles) {
                  await HomeWorksModel.createHomeWorkFile(file, homeWorkId)
                }
                setSelectedFiles([])
              }
            }

            await HomeWorksModel.getListHomeWork(Number(id))
            HomeWorksModel.isEditHomeWork = false
          }}
        >
          {({ handleSubmit }) => (
            <form onSubmit={handleSubmit}>
              <Stack direction="column" spacing={2} sx={{ py: 3, px: 2 }}>
                <FormTimePicker field="date" label="Дата" />
                <FormInput field="information" />

                {HomeWorksModel.homeWork?.files && HomeWorksModel.homeWork.files.length > 0 && (
                  <HomeWorkFiles
                    files={HomeWorksModel.homeWork.files}
                    homeWorkId={HomeWorksModel.homeWork.id}
                    editable={true}
                  />
                )}

                {selectedFiles.length > 0 && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body1" sx={{ mb: 1 }}>
                      Новые файлы:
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
                  <Button size="small" type="submit" variant="contained" fullWidth>
                    Сохранить
                  </Button>
                </Box>
              </Stack>
            </form>
          )}
        </Formik>
      )}
    </>
  )
}

export default observer(EditHomeWorkForm)
