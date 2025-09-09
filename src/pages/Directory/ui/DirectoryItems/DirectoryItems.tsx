import * as React from 'react'
import { observer } from 'mobx-react-lite'
import { Box, Tab, Tabs, useMediaQuery, useTheme } from '@mui/material'

import Cities from '../../Cities'
import KnowledgeLevel from '../../KnowledgeLevel'
import Office from '../../Office'
import PatternSchedule from '../../PatternSchedule'
import GovermentAgency from '../../GovermentAgency'
import Semestres from 'pages/Directory/Semestres'
import Groups from 'pages/Directory/Groups'
import Documents from 'pages/Directory/Documents'

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3, '@media (max-width: 600px)': { p: 1 } }}>
          <Box>{children}</Box>
        </Box>
      )}
    </div>
  )
}

function indexForTabs(index: number) {
  return {
    id: `vertical-tab-${index}`,
    'aria-controls': `vertical-tabpanel-${index}`
  }
}

function VerticalTabs() {
  const theme = useTheme()
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'))
  const [value, setValue] = React.useState(0)

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue)
  }

  return (
    <Box
      sx={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: {
          xs: 'column',
          sm: 'row'
        },
        height: '100%'
      }}
    >
      <Tabs
        orientation={isSmUp ? 'vertical' : 'horizontal'}
        variant="scrollable"
        ScrollButtonComponent={() => null}
        value={value}
        onChange={handleChange}
        aria-label="Vertical tabs example"
        TabIndicatorProps={{
          style: {
            display: 'none'
          }
        }}
      >
        <Tab label="Города" {...indexForTabs(0)} />
        <Tab label="Государственные органы" {...indexForTabs(1)} />
        {/* <Tab label="Дополнительные курсы" {...indexForTabs(2)} /> */}
        <Tab label="Уровни знаний" {...indexForTabs(2)} />
        <Tab label="Филиалы" {...indexForTabs(3)} />
        {/* <Tab label="Расписание" {...indexForTabs(4)} /> */}
        <Tab label="Семестры" {...indexForTabs(4)} />
        <Tab label="Группы" {...indexForTabs(5)} />
        <Tab label="Документы" {...indexForTabs(6)} />
      </Tabs>
      <Box
        sx={{
          width: '100%',
          overflow: 'auto'
        }}
      >
        <TabPanel value={value} index={0}>
          <Cities />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <GovermentAgency />
        </TabPanel>
        {/* <TabPanel value={value} index={2}>
          <AdditionalCourses />
        </TabPanel> */}
        <TabPanel value={value} index={2}>
          <KnowledgeLevel />
        </TabPanel>
        <TabPanel value={value} index={3}>
          <Office />
        </TabPanel>
        {/* <TabPanel value={value} index={4}>
          <PatternSchedule />
        </TabPanel> */}
        <TabPanel value={value} index={4}>
          <Semestres />
        </TabPanel>
        <TabPanel value={value} index={5}>
          <Groups />
        </TabPanel>
        <TabPanel value={value} index={6}>
          <Documents />
        </TabPanel>
      </Box>
    </Box>
  )
}
export default observer(VerticalTabs)
