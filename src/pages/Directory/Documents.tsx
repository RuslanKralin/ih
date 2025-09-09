import * as yup from 'yup'
import { Formik } from 'formik'
import { observer } from 'mobx-react-lite'
import { useEffect, useRef, useState } from 'react'
import { Box, Button, Typography, Link } from '@mui/material'
import { GiCheckMark } from 'react-icons/gi'
import { MdDeleteForever } from 'react-icons/md'
import { FiDownload, FiUpload } from 'react-icons/fi'

import { commonStringValidation } from 'shared/validations'
import { FormInput, Spinner } from 'shared/ui'

import { DocumentsModel } from './model'

function Documents() {
  const [isActive, setIsActive] = useState<number | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [selectedFileName, setSelectedFileName] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    DocumentsModel.get()
  }, [])

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const selectedFile = event.target.files[0]
      setFile(selectedFile)
      setSelectedFileName(selectedFile.name)
    }
  }

  const handleDownload = (fileUrl: string, fileName: string) => {
    // Создаем ссылку для скачивания файла
    const link = document.createElement('a')
    link.href = fileUrl
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const validationSchema = yup.object().shape({
    name: commonStringValidation(3, 50)
  })

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Название
        </Typography>
        <Typography sx={{ fontWeight: 600, color: ({ palette }) => palette.text.primary }}>
          Файл
        </Typography>
      </Box>
      {DocumentsModel.isAddNote ? (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Formik
            initialValues={{
              name: ''
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              DocumentsModel.create({
                name: values.name,
                file: file!
              })
              DocumentsModel.toggleShowAddNote()
            }}
          >
            {({ handleSubmit }) => (
              <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    width: '100%'
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '2rem',
                      width: '100%'
                    }}
                  >
                    <FormInput field="name" label="Название" size="small" />

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <input
                        type="file"
                        id="file-upload"
                        onChange={handleFileChange}
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                      />
                      <Button
                        variant="outlined"
                        onClick={() => fileInputRef.current?.click()}
                        startIcon={<FiUpload />}
                        size="small"
                        sx={{ height: '3rem' }}
                      >
                        Выбрать файл
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={{ maxWidth: '8rem', minWidth: '8rem', height: '3rem', p: 0 }}
                        size="small"
                        disabled={!file}
                      >
                        Сохранить
                      </Button>
                    </Box>
                  </Box>

                  {selectedFileName && (
                    <Typography sx={{ ml: 1 }}>Выбранный файл: {selectedFileName}</Typography>
                  )}
                </Box>
              </form>
            )}
          </Formik>
        </Box>
      ) : (
        <Button
          onClick={() => DocumentsModel.toggleShowAddNote()}
          variant="contained"
          size="small"
          sx={{ maxWidth: '8rem', minWidth: '8rem', alignSelf: 'end', height: '2.5rem' }}
        >
          Добавить
        </Button>
      )}

      {DocumentsModel.loading.has ? (
        <Spinner />
      ) : (
        <>
          {DocumentsModel.DocumentsData.map((document, index) => (
            <Box
              key={document.id}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '2rem',
                alignItems: 'center',
                padding: '0.5rem',
                borderBottom: '1px solid #eee'
              }}
            >
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                {isActive === index ? (
                  <Formik
                    initialValues={{ name: document.name }}
                    validationSchema={validationSchema}
                    onSubmit={async (values) => {
                      setIsActive(null)
                    }}
                  >
                    {({ handleSubmit }) => (
                      <form
                        onSubmit={handleSubmit}
                        style={{ display: 'flex', alignItems: 'center' }}
                      >
                        <FormInput
                          field="name"
                          size="small"
                          variant="standard"
                          isEditActive={true}
                        />
                        <Button type="submit">
                          <GiCheckMark size={25} color="#10B981" />
                        </Button>
                      </form>
                    )}
                  </Formik>
                ) : (
                  <Typography>{document.name}</Typography>
                )}

                {/* Отображаем ссылку на файл */}
                <Link
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    handleDownload(document.file, document.name)
                  }}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'primary.main'
                  }}
                >
                  <FiDownload size={16} />
                  <Typography>Скачать файл</Typography>
                </Link>
              </Box>

              <Box sx={{ display: 'flex' }}>
                <Button
                  onClick={async () => {
                    try {
                      await DocumentsModel.remove(document.id)
                    } catch (error) {
                      console.error('Error deleting document:', error)
                    }
                  }}
                >
                  <MdDeleteForever size={30} color="#922E2E" />
                </Button>
              </Box>
            </Box>
          ))}
        </>
      )}
    </Box>
  )
}

export default observer(Documents)
