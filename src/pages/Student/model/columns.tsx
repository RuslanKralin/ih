import { NavigateFunction } from 'react-router-dom'
import { Box, Button, Chip } from '@mui/material'

import { formatDateFromSeconds } from 'shared/helpers'
import { Semester, TableColumn } from 'shared/types'
import { ROUTES } from 'shared/consts'

import { StudentModel } from '.'

export const getColumns = () => [
  {
    title: 'Семестр',
    key: 'name'
  },
  {
    title: 'Филиал',
    key: 'office',
    getValue: ({ office }: Semester) => office?.address || '-'
  },
  {
    title: 'Человек',
    key: 'max_count'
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
      lecture1 ? `${lecture1.name_ru} ${lecture1.surname_ru}` : '-'
  },
  {
    title: 'Преподаватель 2',
    key: 'lecture2',
    getValue: ({ lecture2 }: Semester) =>
      lecture2 ? `${lecture2.name_ru} ${lecture2.surname_ru}` : '-'
  }
]

export const getColumnsForAllSemestrs = (): TableColumn[] => [
  {
    title: '№',
    key: 'id',
    getValue: ({ id }: Semester) => id
  },
  {
    title: 'Семестр',
    key: 'name',
    getValue: ({ name }: Semester) => name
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

    cellProps: ({ max_count, student_count }: Semester) => ({
      sx: student_count >= max_count ? { backgroundColor: 'rgba(255, 0, 0, 0.5)' } : {}
    }),
    isSortable: true,
    ascending: (isSort) => StudentModel.howToSortMaxCount(isSort)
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
      lecture1 ? `${lecture1.name_ru} ${lecture1.surname_ru}` : '-'
  },
  {
    title: 'Преподаватель 2',
    key: 'lecture2',
    getValue: ({ lecture2 }: Semester) =>
      lecture2 ? `${lecture2.name_ru} ${lecture2.surname_ru}` : '-'
  }
]

export const getHistotyColums = (navigate: NavigateFunction) => [
  {
    title: 'Семестр',
    key: 'name'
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
    title: 'Филиал',
    key: 'office',
    getValue: ({ office }: Semester) => office?.address
  },
  {
    title: 'Оценки',
    key: 'graduation',
    getValue: ({ id }: Semester) => {
      const graduation =
        StudentModel.studenthistory.graduation.find((item: any) => item?.semester === id) || null

      return (
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Chip label={`${graduation?.persent}%`} />
          <Chip label={`${graduation?.certification} C`} />
          <Chip label={`${graduation?.w} W`} />
        </Box>
      )
    }
  },

  {
    title: 'Преподаватель 1',
    key: 'lecture1',
    getValue: ({ lecture1 }: Semester) =>
      lecture1 ? `${lecture1.name_ru} ${lecture1.surname_ru}` : '-'
  },
  {
    title: 'Преподаватель 2',
    key: 'lecture2',
    getValue: ({ lecture2 }: Semester) =>
      lecture2 ? `${lecture2.name_ru} ${lecture2.surname_ru}` : '-'
  },
  {
    title: 'Действие',
    key: 'action',
    getValue: ({ id }: Semester) => (
      <>
        <Button variant="outlined" onClick={() => navigate(`/gradebook/${id}`)}>
          Перейти в журнал
        </Button>
      </>
    )
  }
]
