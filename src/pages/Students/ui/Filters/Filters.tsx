import { Box } from '@mui/material'
import { GoPersonFill } from 'react-icons/go'
import { IoMdMail } from 'react-icons/io'
import { MdPhoneEnabled } from 'react-icons/md'
import { RiGitBranchFill } from 'react-icons/ri'
import { SiLevelsdotfyi } from 'react-icons/si'

import { KnowledgeLevel, Office } from 'shared/types'
import { CheckboxFilter, InputFilter, SelectFilter } from 'shared/ui'

type Props = {
  indexActiveFilter: number
  setIndexActiveFilter: (index: number) => void
  dataKnowledgeLevel: KnowledgeLevel[]
  dataOffices: Office[]
}

function Filters({
  indexActiveFilter,
  setIndexActiveFilter,
  dataKnowledgeLevel,
  dataOffices
}: Props) {
  return (
    <Box
      sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}
    >
      <Box sx={{ display: 'flex', gap: '1rem' }}>
        <InputFilter
          id={1}
          label="Поиск по ФИО"
          name="surname_ru"
          title="Фамилия"
          type="input"
          activeFilter={indexActiveFilter}
          startIcon={<GoPersonFill />}
          setActiveFilter={setIndexActiveFilter}
        />
        <InputFilter
          id={2}
          startIcon={<MdPhoneEnabled />}
          label=""
          name="phone"
          title="Телефон"
          type="input"
          activeFilter={indexActiveFilter}
          setActiveFilter={setIndexActiveFilter}
        />
        <InputFilter
          id={3}
          startIcon={<IoMdMail />}
          label=""
          name="email"
          title="Email"
          type="input"
          activeFilter={indexActiveFilter}
          setActiveFilter={setIndexActiveFilter}
        />
        <SelectFilter
          id={4}
          startIcon={<SiLevelsdotfyi />}
          label="Уровень"
          name="level"
          title="Уровень знаний"
          type="select"
          data={dataKnowledgeLevel.map((item: KnowledgeLevel) => {
            return { id: item.id, label: item.short_name }
          })}
          activeFilter={indexActiveFilter}
          setActiveFilter={setIndexActiveFilter}
        />
        <SelectFilter
          id={5}
          startIcon={<RiGitBranchFill />}
          label="Офис"
          name="want_offices"
          title="Филиал"
          type="select"
          data={dataOffices.map((office: Office) => {
            return { id: office.id, label: office.address }
          })}
          activeFilter={indexActiveFilter}
          setActiveFilter={setIndexActiveFilter}
        />
      </Box>

      <Box sx={{ display: 'flex', gap: '1rem' }}>
        <CheckboxFilter name="is_adult" label="Детские" type="checkbox" defaultChecked={false} />
        <CheckboxFilter
          name="is_active"
          label="Только активные"
          type="checkbox"
          defaultChecked={true}
        />
      </Box>
    </Box>
  )
}

export default Filters
