import { useCallback, useState } from 'react'
import { Button, Menu, MenuItem } from '@mui/material'
import { observer } from 'mobx-react-lite'
import { toast } from 'react-toastify'
import copy from 'copy-to-clipboard'

import { GoArrowDown } from 'react-icons/go'

import { StudentsModel } from '../../model'

function PageHeaderActionButton({
  toggleModal
}: {
  toggleModal: (modal: 'payment' | 'group') => void
}) {
  const [openActions, setOpenActions] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = useCallback((event: any) => {
    setAnchorEl(event.currentTarget)
    setOpenActions(true)
  }, [])

  const handleClose = useCallback(() => {
    setAnchorEl(null)
    setOpenActions(false)
  }, [])

  return (
    <>
      {StudentsModel.selectStudents.length > 0 && (
        <Button
          onClick={handleClick}
          variant="contained"
          color="info"
          sx={{ height: 'fit-content' }}
          endIcon={<GoArrowDown />}
        >
          Действия с выбранными ({StudentsModel.selectStudents.length})
        </Button>
      )}
      <Menu
        anchorEl={anchorEl}
        open={openActions}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
        sx={{ mt: 1 }}
      >
        <MenuItem
          sx={{
            ':hover': {
              backgroundColor: 'rgba(55, 65, 81, 0.12)'
            }
          }}
          onClick={() => {
            toggleModal('group')
            handleClose()
          }}
        >
          Добавить в группу
        </MenuItem>
        {/* <MenuItem
          sx={{
            ':hover': {
              backgroundColor: 'rgba(55, 65, 81, 0.12)'
            }
          }}
          onClick={async () => {
            await StudentsModel.removeStudents()
            handleClose()
          }}
        >
          Удалить
        </MenuItem> */}
        <MenuItem
          sx={{
            ':hover': {
              backgroundColor: 'rgba(55, 65, 81, 0.12)'
            }
          }}
          onClick={async () => {
            const selectedStudents = StudentsModel.active_students.filter((student) =>
              StudentsModel.selectStudents.includes(student.id)
            )

            const phones = selectedStudents
              .flatMap((student) => student.phones?.map((phone) => phone.number) || [])
              .filter((phone) => phone && phone.trim() !== '')
              .join(', ')

            if (phones) {
              try {
                // Используем библиотеку copy-to-clipboard для надежного копирования
                const success = copy(phones)

                if (success) {
                  toast.success('Телефоны скопированы в буфер обмена')
                } else {
                  toast.error('Не удалось скопировать телефоны в буфер обмена')
                }
              } catch (error) {
                console.log(error)
                toast.error('Не удалось скопировать телефоны в буфер обмена')
              }
            } else {
              toast.warning('У выбранных студентов нет телефонов для копирования')
            }

            handleClose()
          }}
        >
          Скопировать телефон
        </MenuItem>
        <MenuItem
          sx={{
            ':hover': {
              backgroundColor: 'rgba(55, 65, 81, 0.12)'
            }
          }}
          onClick={async () => {
            const selectedStudents = StudentsModel.active_students.filter((student) =>
              StudentsModel.selectStudents.includes(student.id)
            )

            const emails = selectedStudents
              .map((student) => student.email)
              .filter((email) => email && email.trim() !== '')
              .join(', ')

            if (emails) {
              try {
                // Используем библиотеку copy-to-clipboard для надежного копирования
                const success = copy(emails)

                if (success) {
                  toast.success('Email-адреса скопированы в буфер обмена')
                } else {
                  toast.error('Не удалось скопировать email-адреса в буфер обмена')
                }
              } catch (error) {
                console.log(error)
                toast.error('Не удалось скопировать email-адреса в буфер обмена')
              }
            } else {
              toast.warning('У выбранных студентов нет email-адресов для копирования')
            }

            handleClose()
          }}
        >
          Скопировать Email
        </MenuItem>
        <MenuItem
          sx={{
            ':hover': {
              backgroundColor: 'rgba(55, 65, 81, 0.12)'
            }
          }}
          onClick={async () => {
            const selectedStudents = StudentsModel.active_students.filter((student) =>
              StudentsModel.selectStudents.includes(student.id)
            )

            if (selectedStudents.length > 0) {
              try {
                const tableData = selectedStudents.map((student) => ({
                  Фамилия: student.surname_ru,
                  Имя: student.name_ru,
                  Отчество: student.middle_ru,
                  Email: student.email,
                  Телефоны: student.phones?.map((p) => `${p.number} (${p.owner})`).join(', ') || '',
                  'Дата рождения': new Date(student.birth * 1000).toLocaleDateString(),
                  'Уровень знаний': student.level?.short_name || '',
                  Примечание: student.notice
                }))

                const headers = Object.keys(tableData[0])

                let tsvContent = headers.join('\t') + '\n'

                tableData.forEach((row) => {
                  const rowValues = headers.map((header) => {
                    const value = (row as Record<string, any>)[header] || ''
                    return String(value).replace(/\t/g, ' ').replace(/\n/g, ' ')
                  })
                  tsvContent += rowValues.join('\t') + '\n'
                })

                copy(tsvContent)
              } catch (error) {
                console.log(error)
                toast.error('Не удалось скопировать информацию в буфер обмена')
              }
            } else {
              toast.warning('Нет выбранных студентов для копирования')
            }

            handleClose()
          }}
        >
          Скопировать таблицу
        </MenuItem>
      </Menu>
    </>
  )
}

export default observer(PageHeaderActionButton)
