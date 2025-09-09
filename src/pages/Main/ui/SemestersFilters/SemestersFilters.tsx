import { useSearchParams } from 'react-router-dom'
import { Box, FormControl, FormControlLabel, Radio, RadioGroup } from '@mui/material'
import { GoPersonFill } from 'react-icons/go'
import { HiUserGroup } from 'react-icons/hi2'
import { RiGitBranchFill } from 'react-icons/ri'

import { InputFilter, SelectFilter } from 'shared/ui'
import { Office, Teacher } from 'shared/types'

type Props = {
  indexActiveFilter: number
  setIndexActiveFilter: (newActiveFilter: number) => void
  teachersData: Teacher[]
  officesData: Office[]
}

function SemestersFilters({
  indexActiveFilter,
  setIndexActiveFilter,
  teachersData,
  officesData
}: Props) {
  const [searchParams, setSearchParams] = useSearchParams()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, label?: string) => {
    if (label === 'Взрослые') {
      setSearchParams((searchParams) => {
        searchParams.set('is_adult', String(true))
        return searchParams
      })
    } else if (label === 'Дети') {
      setSearchParams((searchParams) => {
        searchParams.set('is_adult', String(false))
        return searchParams
      })
    } else {
      setSearchParams((searchParams) => {
        searchParams.delete('is_adult')
        return searchParams
      })
    }
  }
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Box sx={{ display: 'flex', gap: '1rem' }}>
        <InputFilter
          id={3}
          label="Поиск по группам"
          name="group_name"
          title="Группа"
          type="input"
          activeFilter={indexActiveFilter}
          startIcon={<HiUserGroup />}
          setActiveFilter={setIndexActiveFilter}
        />
        <SelectFilter
          id={4}
          startIcon={<GoPersonFill />}
          name="lecture1_id"
          title="Преподаватель"
          type="select"
          data={teachersData.map((teacher: Teacher) => {
            return { id: teacher.id, label: teacher.surname_ru + ' ' + teacher.name_ru }
          })}
          activeFilter={indexActiveFilter}
          setActiveFilter={setIndexActiveFilter}
        />
        <SelectFilter
          id={5}
          startIcon={<RiGitBranchFill />}
          label=""
          name="office"
          title="Офис"
          type="select"
          data={officesData.map((office: any) => {
            return { label: office.address, id: office.id }
          })}
          activeFilter={indexActiveFilter}
          setActiveFilter={setIndexActiveFilter}
        />
      </Box>

      <Box sx={{ display: 'flex', ml: '1rem' }}>
        <FormControl sx={{ minWidth: 'fit-content' }}>
          <RadioGroup
            defaultValue="true"
            row
            sx={{
              flexWrap: 'nowrap',
              whiteSpace: 'nowrap'
            }}
          >
            <FormControlLabel
              value="true"
              control={<Radio />}
              label="Взрослые"
              onChange={(e: any) => handleChange(e, 'Взрослые')}
            />
            <FormControlLabel
              value="false"
              control={<Radio />}
              label="Дети"
              onChange={(e: any) => handleChange(e, 'Дети')}
            />
            <FormControlLabel
              value=""
              control={<Radio />}
              label="Все"
              onChange={(e: any) => handleChange(e, 'Все')}
            />
          </RadioGroup>
        </FormControl>
      </Box>
    </Box>
  )
}

export default SemestersFilters
