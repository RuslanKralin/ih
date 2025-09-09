import { Box } from '@mui/material'
import { GoPersonFill } from 'react-icons/go'
import { MdPhoneEnabled } from 'react-icons/md'

import { CheckboxFilter } from 'shared/ui'

import { Filter } from '../Filter'

type Props = {
  indexActiveFilter: number
  setIndexActiveFilter: (newActiveFilter: number) => void
}

function StudentsFilters({ indexActiveFilter, setIndexActiveFilter }: Props) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        gap: '1rem'
      }}
    >
      <Box sx={{ display: 'flex', gap: '1rem' }}>
        <Filter
          id={1}
          label="Поиск по фамилии"
          title="Фамилия"
          activeFilter={indexActiveFilter}
          startIcon={<GoPersonFill />}
          setActiveFilter={setIndexActiveFilter}
        />
        <Filter
          id={2}
          label="Поиск по телефону"
          title="Телефон"
          activeFilter={indexActiveFilter}
          startIcon={<MdPhoneEnabled />}
          setActiveFilter={setIndexActiveFilter}
        />
      </Box>
    </Box>
  )
}

export default StudentsFilters
