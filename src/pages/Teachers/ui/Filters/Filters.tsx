import { Box } from '@mui/material'
import { GoPersonFill } from 'react-icons/go'
import { MdPhoneEnabled } from 'react-icons/md'

import { CheckboxFilter, InputFilter } from 'shared/ui'

type Props = {
  indexActiveFilter: number
  setIndexActiveFilter: (newActiveFilter: number) => void
}

function Filters({ indexActiveFilter, setIndexActiveFilter }: Props) {
  return (
    <Box
      sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}
    >
      <Box sx={{ display: 'flex', gap: '1rem' }}>
        <InputFilter
          id={1}
          label="Поиск по фамилии"
          name="surname_ru"
          title="Фамилия"
          type="input"
          activeFilter={indexActiveFilter}
          startIcon={<GoPersonFill />}
          setActiveFilter={setIndexActiveFilter}
        />
        <InputFilter
          id={2}
          label="Поиск по телефону"
          name="phone"
          title="Телефон"
          type="input"
          activeFilter={indexActiveFilter}
          startIcon={<MdPhoneEnabled />}
          setActiveFilter={setIndexActiveFilter}
        />
      </Box>
      <Box>
        <CheckboxFilter name="is_active" type="checkbox" label="Активный" defaultChecked={true} />
      </Box>
    </Box>
  )
}

export default Filters
