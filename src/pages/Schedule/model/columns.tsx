import { Box, Checkbox } from '@mui/material'

import { formatDateFromSeconds } from 'shared/helpers'
import { Semester, TableColumn } from 'shared/types'
import { ScheduleModel } from '.'

export const getColumnsForAllSemestrs = (): TableColumn[] => [
  {
    title: 'Выбор',
    key: 'select',
    getValue: ({ id }: Semester) => (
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
          ScheduleModel.startDragging(id)
        }}
        onMouseOver={(e) => {
          e.stopPropagation()
          if (ScheduleModel.isDragging) {
            ScheduleModel.handleDragOver(id)
          }
        }}
        onMouseUp={(e) => {
          e.stopPropagation()
          ScheduleModel.stopDragging()
        }}
      >
        <Checkbox checked={ScheduleModel.selectSchedule.includes(id)} />
      </Box>
    )
  },

  {
    title: 'Семестр',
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
    getValue: ({ group_name }: Semester) => group_name
  },
  {
    title: 'Филиал',
    key: 'office',
    getValue: ({ office }: Semester) => office?.address
  },
  {
    title: 'Чел.',
    key: 'max_count',
    getValue: ({ student_count }: Semester) => student_count
  },
  {
    title: 'Max чел.',
    key: 'max_count',
    getValue: ({ max_count }: Semester) => max_count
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
