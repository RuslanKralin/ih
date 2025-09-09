import { RiGitBranchFill } from 'react-icons/ri'

import { Office } from 'shared/types'
import { InputFilter, SelectFilter } from 'shared/ui'

type Props = {
  indexActiveFilter: number
  setIndexActiveFilter: (index: number) => void
  dataOffices: Office[]
}

function Filters({ indexActiveFilter, setIndexActiveFilter, dataOffices }: Props) {
  return (
    <>
      <SelectFilter
        id={1}
        startIcon={<RiGitBranchFill />}
        label=""
        name="office"
        title="Офис"
        type="select"
        data={dataOffices.map((office: Office) => {
          return { id: office.id, label: office?.address }
        })}
        activeFilter={indexActiveFilter}
        setActiveFilter={setIndexActiveFilter}
      />
      <InputFilter
        id={2}
        startIcon={<RiGitBranchFill />}
        label="Поиск по семестрам"
        name="name"
        title="Семестр"
        type="input"
        activeFilter={indexActiveFilter}
        setActiveFilter={setIndexActiveFilter}
      />
    </>
  )
}

export default Filters
