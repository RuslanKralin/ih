import { Semester } from 'shared/types'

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

// пусть пока будет
// export const getColumnsForAllSemestrs = (): TableColumn[] => [
//   {
//     title: '№',
//     key: 'id',
//     getValue: ({ id }: Semester) => id
//   },
//   {
//     title: 'Семестр',
//     key: 'name',
//     getValue: ({ name }: Semester) => name
//   },
//   {
//     title: 'Начало',
//     key: 'date_start',
//     getValue: ({ date_start }: Semester) => formatDateFromSeconds(date_start)
//   },
//   {
//     title: 'Конец',
//     key: 'date_to',
//     getValue: ({ date_to }: Semester) => formatDateFromSeconds(date_to)
//   },

//   {
//     title: 'Филиал',
//     key: 'office',
//     getValue: ({ office }: Semester) => office?.address
//   },
//   {
//     title: 'Уровень',
//     key: 'level_knowledge',
//     getValue: ({ level_knowledge }: Semester) => level_knowledge?.short_name
//   },
//   {
//     title: 'Человек',
//     key: 'max_count',
//     getValue: ({ max_count }: Semester) => max_count,
//     isSortable: true,
//     ascending: (isSort) => TeacherModel.howToSortMaxCount(isSort)
//   },
//   {
//     title: 'Пн',
//     key: 'monday',
//     getValue: ({ schedule }: Semester) => schedule?.monday
//   },
//   {
//     title: 'Вт',
//     key: 'tuesday',
//     getValue: ({ schedule }: Semester) => schedule?.tuesday
//   },
//   {
//     title: 'Ср',
//     key: 'wednesday',
//     getValue: ({ schedule }: Semester) => schedule?.wednesday
//   },
//   {
//     title: 'Чт',
//     key: 'thursday',
//     getValue: ({ schedule }: Semester) => schedule?.thursday
//   },
//   {
//     title: 'Пт',
//     key: 'friday',
//     getValue: ({ schedule }: Semester) => schedule?.friday
//   },
//   {
//     title: 'Сб',
//     key: 'saturday',
//     getValue: ({ schedule }: Semester) => schedule?.saturday
//   },
//   {
//     title: 'Преподаватель 1',
//     key: 'lecture1',
//     getValue: ({ lecture1 }: Semester) => lecture1?.name_ru + ' ' + lecture1?.surname_ru
//   },
//   {
//     title: 'Преподаватель 2',
//     key: 'lecture2',
//     getValue: ({ lecture2 }: Semester) => lecture2?.name_ru + ' ' + lecture2?.surname_ru
//   },
//   {
//     title: 'Действия',
//     key: 'actions',
//     getValue: ({ id }: Semester) => {
//       const isEnrolled = TeacherModel.isTeacherInSemester(id)

//       return isEnrolled ? (
//         <Button
//           sx={{ color: '#922E2E' }}
//           disabled={!TeacherModel.isEdit}
//           onClick={() => {
//             // TeacherModel.deleteStudent(id)
//           }}
//         >
//           Удалить из семестра
//         </Button>
//       ) : (
//         <Button
//           sx={{ color: '#10B981' }}
//           disabled={!TeacherModel.isEdit}
//           onClick={() => {
//             // StudentModel.addStudent(id)
//           }}
//         >
//           Добавить в семестр
//         </Button>
//       )
//     }
//   }
// ]
