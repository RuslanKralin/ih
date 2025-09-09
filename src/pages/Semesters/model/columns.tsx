import { Box, Button, Tooltip } from '@mui/material'
import { FaRegEdit } from 'react-icons/fa'
import { MdDeleteForever } from 'react-icons/md'
import { FiTrendingUp } from 'react-icons/fi'

import { Semester } from 'shared/types'
import { formatDateFromSeconds } from 'shared/helpers'

import { SemestersModel } from '.'

const actionButtons = (semester: Semester, is_active: string) => (
  <Box sx={{ display: 'flex' }}>
    <Button
      type="button"
      onClick={() => {
        SemestersModel.semester = semester
        SemestersModel.toggleEditForm()
      }}
    >
      <FaRegEdit size={26} />
    </Button>
    <Button
      onClick={() => {
        SemestersModel.remove(semester.id, Boolean(is_active))
      }}
    >
      <MdDeleteForever size={26} color="#922E2E" />
    </Button>

    {/* {semester.is_active && (
      <Button
        title="Перевод на следующий уровень"
        onClick={() => {
          SemestersModel.upGrade(semester.id)
        }}
      >
        <span>
          <FiTrendingUp size={26} color="#10B981" />
        </span>
      </Button>
    )} */}
  </Box>
)
export const getColumns = (is_active: string) => [
  {
    title: 'Семестр',
    key: 'name',
    getValue: ({ name }: Semester) => name
  },
  {
    title: 'Группа',
    key: 'group_name',
    getValue: ({ group_name }: Semester) => group_name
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
    title: 'Человек',
    key: 'max_count',
    getValue: ({ student_count }: Semester) => student_count
  },
  {
    title: 'Цена',
    key: 'price',
    getValue: ({ price }: Semester) => price
  },
  {
    title: 'Уровень',
    key: 'level_knowledge',
    getValue: ({ level_knowledge }: Semester) => level_knowledge?.short_name
  },
  {
    title: 'Сл. уровень',
    key: 'next_level_knowledge',
    getValue: ({ next_level_knoweledge }: Semester) => next_level_knoweledge?.short_name
  },
  {
    title: 'Взрослые/Дети',
    key: 'is_adult',
    getValue: ({ is_adult }: Semester) => (is_adult ? 'Взрослые' : 'Дети')
  },
  {
    title: 'Филиал',
    key: 'office',
    getValue: ({ office }: Semester) => office?.address
  },
  {
    title: 'Ссылка',
    key: 'link',
    getValue: ({ link }: Semester) => link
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
      lecture1 && lecture1.name_ru && lecture1.surname_ru
        ? `${lecture1.name_ru} ${lecture1.surname_ru}`
        : '—'
  },
  {
    title: 'Преподаватель 2',
    key: 'lecture2',
    getValue: ({ lecture2 }: Semester) =>
      lecture2 && lecture2.name_ru && lecture2.surname_ru
        ? `${lecture2.name_ru} ${lecture2.surname_ru}`
        : '—'
  },
  {
    title: 'Действия',
    key: 'actions',
    getValue: (semester: Semester) => actionButtons(semester, is_active)
  }
]
