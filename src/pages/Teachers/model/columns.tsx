import { NavigateFunction, generatePath } from 'react-router-dom'
import { Button, Typography } from '@mui/material'
import { MdDeleteForever } from 'react-icons/md'

import { PersonInfo } from 'shared/ui'
import { ROUTES } from 'shared/consts'
import { fullName } from 'shared/helpers'
import { Office, TableColumn, Teacher } from 'shared/types'

import { TeachersModel } from '.'

export const getColumns = (navigate: NavigateFunction): TableColumn[] => [
  {
    title: 'ФИО',
    key: 'name_ru',
    getValue: ({ email, id, surname_ru, name_ru, middle_ru }: Teacher) => (
      <PersonInfo
        onClick={() => navigate(generatePath(ROUTES.TEACHER, { id: String(id) }))}
        id={id}
        fullName={fullName(surname_ru, middle_ru, name_ru)}
        email={email}
      />
    )
  },
  {
    title: 'Статус работы',
    key: 'is_active',
    getValue: ({ is_active }: Teacher) => (is_active === true ? 'активный' : 'неактивный')
  },
  {
    title: 'Примечание',
    key: 'notice',
    width: '300px',
    getValue: ({ notice }: Teacher) => (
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
    getValue: ({ id }: Teacher) => (
      <Button onClick={() => TeachersModel.remove(id)}>
        <MdDeleteForever size={26} color="#922E2E" />
      </Button>
    )
  }
]
