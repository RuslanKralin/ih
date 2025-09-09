import { Box, Button, Checkbox, Typography } from '@mui/material'
import { generatePath, NavigateFunction } from 'react-router-dom'
import { MdDeleteForever } from 'react-icons/md'

import { PersonInfo } from 'shared/ui'
import { ROUTES } from 'shared/consts'
import { Student, TableColumn } from 'shared/types'

import { StudentsModel } from '.'

function fullName(name: string, surName: string, middleName: string) {
  return `${name} ${surName} ${middleName}`
}

export const getColumns = (navigate: NavigateFunction): TableColumn[] => [
  {
    title: 'Выбор',
    key: 'select',
    getValue: ({ id }: Student) => (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          width: '100%',
          height: '100%',
          cursor: 'pointer'
        }}
        onMouseDown={(e) => {
          e.stopPropagation()
          StudentsModel.startDragging(id)
        }}
        onMouseOver={(e) => {
          e.stopPropagation()
          StudentsModel.handleDragOver(id)
        }}
        onMouseUp={(e) => {
          e.stopPropagation()
          StudentsModel.stopDragging()
        }}
      >
        <Checkbox checked={StudentsModel.selectStudents.includes(id)} />
      </Box>
    )
  },
  {
    title: 'ФИО',
    key: 'name_ru',
    getValue: ({ email, id, name_ru, surname_ru, middle_ru }: Student) => (
      <PersonInfo
        onClick={() => {
          const url = generatePath(ROUTES.STUDENT, { id: String(id) })
          const width = 800
          const height = 600
          const left = (window.innerWidth - width) / 2 + window.screenX
          const top = (window.innerHeight - height) / 2 + window.screenY
          window.open(
            url,
            `student_${id}`,
            `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes,status=yes,location=yes`
          )
        }}
        id={id}
        fullName={fullName(surname_ru, name_ru, middle_ru)}
        email={email}
      />
    ),
    isSortable: true,
    ascending: (isSort) => StudentsModel.howToSortStudentsBySurname(isSort)
  },
  {
    title: 'Уровень',
    key: 'level',
    getValue: ({ level }: Student) => level?.short_name || '-'
  },
  {
    title: 'Возраст',
    key: 'age',
    getValue: ({ birth }: Student) => {
      const birthDate = new Date(birth * 1000)
      const today = new Date()
      let age = today.getFullYear() - birthDate.getFullYear()
      const monthDiff = today.getMonth() - birthDate.getMonth()

      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--
      }

      return age
    },
    isSortable: true,
    ascending: (isSort) => StudentsModel.howToSortStudentsByAge(isSort)
  },
  {
    title: 'Статус',
    key: 'status',
    getValue: ({ is_active }: Student) => (is_active === true ? 'активный' : 'неактивный')
  },
  {
    title: 'Группа',
    key: 'group',
    getValue: ({ semesters }: Student) => semesters.map((semester) => semester.name).join(', ')
  },
  {
    title: 'Филиал',
    key: 'branch',
    getValue: ({ semesters }: Student) =>
      semesters.map((semester) => semester.office?.address || 'Не указан').join(', ')
  },
  {
    title: 'Оплата',
    key: 'payment'
  },
  {
    title: 'Телефон',
    key: 'phone',
    getValue: ({ phones }: Student) => phones.map((phone) => phone.number).join(', ')
  },
  {
    title: 'Почта',
    key: 'email'
  },
  {
    title: 'Примечание',
    key: 'notice',
    width: '300px',
    getValue: ({ notice }: Student) => (
      <Typography
        title={notice}
        sx={{
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          maxWidth: '280px'
        }}
      >
        {notice?.length > 30 ? `${notice.slice(0, 30)}...` : notice}
      </Typography>
    )
  },
  {
    title: 'Действия',
    key: 'actions',
    getValue: ({ id }: Student) => (
      <Button onClick={() => StudentsModel.remove(id)}>
        <MdDeleteForever size={26} color="#922E2E" />
      </Button>
    )
  }
]
