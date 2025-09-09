import { Typography } from '@mui/material'
import { generatePath, NavigateFunction } from 'react-router-dom'

import { TableColumn } from 'shared/types/common'
import { Semester } from 'shared/types'
import { formatDateFromSeconds } from 'shared/helpers'
import { ROUTES } from 'shared/consts'

export const getColumns = (navigate: NavigateFunction): TableColumn[] => [
  {
    title: 'Семестр',
    key: 'name',
    getValue: ({ name }: Semester) => <Typography>{name}</Typography>
  },
  {
    title: 'Период',
    key: 'date_start',
    getValue: ({ date_start, date_to }: Semester) =>
      `${formatDateFromSeconds(date_start)} -  ${formatDateFromSeconds(date_to)}`
  },
  {
    title: 'Филиал',
    key: 'branch',
    getValue: ({ office }: Semester) => (office?.address ? office?.address : 'Отсутствует')
  }
]
