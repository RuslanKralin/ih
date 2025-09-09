import { useState, useEffect, useMemo } from 'react'
import { observer } from 'mobx-react-lite'
import { useFormikContext } from 'formik'
import { Box, Tab, Tabs, FormControl, RadioGroup, FormControlLabel, Radio } from '@mui/material'

import { StudentModel } from 'pages/Student/model'

import { History, Questionary, CurrentCourse, Contacts, Schedule, Payment } from '../TabPanelItems'

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  )
}

function activeTabPanel(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`
  }
}

const TabItems = [
  { label: 'Анкета', index: 0, panel: <Questionary /> },
  // { label: 'Текущий курс', index: 1, panel: <CurrentCourse /> },
  { label: 'Контакты', index: 1, panel: <Contacts /> },
  { label: 'Расписание', index: 2, panel: <Schedule /> },
  {
    label: 'История учёбы',
    index: 3,
    panel: <History />
  },
  { label: 'Оплата', index: 4, panel: <Payment /> }
]
function BasicTabs() {
  const { values, setFieldValue } = useFormikContext<any>()
  const [activeIndexOfTabPanel, setActiveIndexOfTabPanel] = useState(
    StudentModel.activeTabIndex || 0
  )

  const handleChange = (event: React.SyntheticEvent, index: number) => {
    setActiveIndexOfTabPanel(index)
    StudentModel.activeTabIndex = index
  }

  useEffect(() => {
    if (StudentModel.activeTabIndex !== undefined) {
      setActiveIndexOfTabPanel(StudentModel.activeTabIndex)
    }
  }, [])

  return (
    <Box sx={{ width: '100%', marginTop: '2rem' }}>
      <Box
        sx={{
          borderBottom: 1,
          borderColor: 'divider'
        }}
      >
        <Box
          sx={{
            maxWidth: '100%',
            overflow: 'auto',
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          <Tabs
            value={activeIndexOfTabPanel}
            onChange={handleChange}
            variant="scrollable"
            scrollButtons="auto"
            TabIndicatorProps={{
              style: {
                display: 'none'
              }
            }}
            sx={{
              minWidth: 'max-content'
            }}
          >
            {TabItems.map((tab) => (
              <Tab key={tab.label} label={tab.label} {...activeTabPanel(tab.index)} />
            ))}
          </Tabs>
          <Box>
            {' '}
            <FormControl>
              <RadioGroup
                row
                name="is_active"
                value={values.is_active ? 'true' : 'false'}
                onChange={(e) => {
                  setFieldValue('is_active', e.target.value === 'true')
                }}
              >
                <FormControlLabel
                  value="true"
                  control={<Radio />}
                  label="Активный"
                  disabled={!StudentModel.isEdit}
                />
                <FormControlLabel
                  value="false"
                  control={<Radio />}
                  label="В архиве"
                  disabled={!StudentModel.isEdit}
                />
              </RadioGroup>
            </FormControl>
          </Box>
        </Box>
      </Box>

      {TabItems.map((tab) => (
        <CustomTabPanel key={tab.label} value={activeIndexOfTabPanel} index={tab.index}>
          {tab.panel}
        </CustomTabPanel>
      ))}
    </Box>
  )
}

export default observer(BasicTabs)
