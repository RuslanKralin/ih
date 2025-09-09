import { Box, Typography } from '@mui/material'
import { generatePath, NavigateFunction } from 'react-router-dom'

import { TableColumn } from 'shared/types/common'
import { Semester, Student } from 'shared/types'
import { formatDateFromSeconds, getAge } from 'shared/helpers'
import { ROUTES } from 'shared/consts'

import { MainModel } from '.'

export const getColumnsForSingleSemestr = (navigate: NavigateFunction): TableColumn[] => [
  {
    title: '№',
    key: 'number',
    getValue: ({ id }: Student) => id
  },
  {
    title: 'ФИО',
    key: 'fullName',
    getValue: ({ name_ru, surname_ru, middle_ru, id }: Student) => (
      <Box onClick={() => navigate(generatePath(ROUTES.STUDENT, { id: String(id) }))}>
        {surname_ru} {name_ru} {middle_ru}
      </Box>
    )
  },
  {
    title: 'Возраст',
    key: 'age',
    getValue: ({ birth }: Student) => getAge(birth),
    isSortable: true,
    ascending: (isSort) => MainModel.howToSortStudentsAge(isSort)
  },
  {
    title: 'Статус',
    key: 'status',
    getValue: ({ is_active }: Student) => (is_active === true ? 'активный' : 'неактивный')
  },

  {
    title: 'Оплата',
    key: 'payment'
  },
  {
    title: 'Телефон',
    key: 'phone',
    getValue: ({ phone }: Student) => phone
  },
  {
    title: 'Примечания',
    key: 'notes',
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
  }
]

export const getColumnsForAllSemestrs = (): TableColumn[] => [
  {
    title: '№',
    key: 'id',
    getValue: ({ id }: Semester) => id
  },
  {
    title: 'Название',
    key: 'name',
    getValue: ({ name }: Semester) => name
  },
  {
    title: 'Начало',
    key: 'date_start',
    getValue: ({ date_start }: Semester) => formatDateFromSeconds(date_start)
  },
  {
    title: 'Конец',
    key: 'date_to',
    getValue: ({ date_to }: Semester) => formatDateFromSeconds(date_to)
  },
  {
    title: 'Группа',
    key: 'group_name',
  },

  {
    title: 'Филиал',
    key: 'office',
    getValue: ({ office }: Semester) => office?.address
  },
  {
    title: 'Уровень',
    key: 'level_knowledge',
    getValue: ({ level_knowledge }: Semester) => level_knowledge?.short_name
  },
  {
    title: 'Человек',
    key: 'student_count',
    getValue: ({ student_count }: Semester) => student_count,
    isSortable: true,
    ascending: (isSort) => MainModel.howToSortStudentCount(isSort)
  },
  {
    title: 'Пн',
    key: 'monday',
    children: [
      {
        title: 'время',
        key: 'monday_time',
        getValue: ({ schedule }: Semester) => schedule?.monday.split('-')[0] || '—'
      },
      {
        title: 'ауд.',
        key: 'monday_room',
        getValue: ({ schedule }: Semester) => schedule?.monday_room || '—'
      }
    ]
  },
  {
    title: 'Вт',
    key: 'tuesday',
    children: [
      {
        title: 'время',
        key: 'tuesday_time',
        getValue: ({ schedule }: Semester) => schedule?.tuesday.split('-')[0] || '—'
      },
      {
        title: 'ауд.',
        key: 'tuesday_room',
        getValue: ({ schedule }: Semester) => schedule?.tuesday_room || '—'
      }
    ]
  },
  {
    title: 'Ср',
    key: 'wednesday',
    children: [
      {
        title: 'время',
        key: 'wednesday_time',
        getValue: ({ schedule }: Semester) => schedule?.wednesday.split('-')[0] || '—'
      },
      {
        title: 'ауд.',
        key: 'wednesday_room',
        getValue: ({ schedule }: Semester) => schedule?.wednesday_room || '—'
      }
    ]
  },
  {
    title: 'Чт',
    key: 'thursday',
    children: [
      {
        title: 'время',
        key: 'thursday_time',
        getValue: ({ schedule }: Semester) => schedule?.thursday.split('-')[0] || '—'
      },
      {
        title: 'ауд.',
        key: 'thursday_room',
        getValue: ({ schedule }: Semester) => schedule?.thursday_room || '—'
      }
    ]
  },
  {
    title: 'Пт',
    key: 'friday',
    children: [
      {
        title: 'время',
        key: 'friday_time',
        getValue: ({ schedule }: Semester) => schedule?.friday.split('-')[0] || '—'
      },
      {
        title: 'ауд.',
        key: 'friday_room',
        getValue: ({ schedule }: Semester) => schedule?.friday_room || '—'
      }
    ]
  },
  {
    title: 'Сб',
    key: 'saturday',
    children: [
      {
        title: 'время',
        key: 'saturday_time',
        getValue: ({ schedule }: Semester) => schedule?.saturday.split('-')[0] || '—'
      },
      {
        title: 'ауд.',
        key: 'saturday_room',
        getValue: ({ schedule }: Semester) => schedule?.saturday_room || '—'
      }
    ]
  },
  {
    title: 'Преподаватель 1',
    key: 'lecture1',
    getValue: ({ lecture1 }: Semester) =>
      lecture1 ? `${lecture1.name_ru} ${lecture1.surname_ru}` : 'Не указано'
  },
  {
    title: 'Преподаватель 2',
    key: 'lecture2',
    getValue: ({ lecture2 }: Semester) =>
      lecture2 ? `${lecture2.name_ru} ${lecture2.surname_ru}` : 'Не указано'
  }
]

