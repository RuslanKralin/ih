import { Box } from '@mui/material'
import { observer } from 'mobx-react-lite'

import { PageHeader } from 'widgets'
import { ROUTES } from 'shared/consts'

import { VerticalTabs } from './ui'

function Directory() {
  return (
    <Box sx={{ width: '100%' }}>
      <PageHeader
        pageName="Справочник"
        breadcrumbs={[
          { text: 'Главная страница', to: ROUTES.DEFAULT },
          { text: 'Справочник', to: ROUTES.DIRECTORY }
        ]}
      />
      <VerticalTabs />
    </Box>
  )
}

export default observer(Directory)
