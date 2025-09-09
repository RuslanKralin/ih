import { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Box, Tab, Tabs, FormControl, RadioGroup, FormControlLabel, Radio } from '@mui/material'
import { useFormikContext } from 'formik'

import { TeacherModel } from '../../model'
import { Questionary, Contacts, Schedule } from '../TabPanelItems'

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
  { label: 'Контакты', index: 1, panel: <Contacts /> },
  { label: 'Рассписание', index: 2, panel: <Schedule /> }
]

function BasicTabs() {
  const { values, setFieldValue } = useFormikContext<any>()
  const [activeIndexOfTabPanel, setActiveIndexOfTabPanel] = useState(
    TeacherModel.activeTabIndex || 0
  )

  const handleChange = (event: React.SyntheticEvent, index: number) => {
    setActiveIndexOfTabPanel(index)
    TeacherModel.activeTabIndex = index
  }

  useEffect(() => {
    if (TeacherModel.activeTabIndex !== undefined) {
      setActiveIndexOfTabPanel(TeacherModel.activeTabIndex)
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
              sx: {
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
                  disabled={!TeacherModel.isEdit}
                />
                <FormControlLabel
                  value="false"
                  control={<Radio />}
                  label="В архиве"
                  disabled={!TeacherModel.isEdit}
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
