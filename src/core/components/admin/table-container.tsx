import { Tabs, Tab, Box } from '@mui/material'
import React, { useState } from 'react'
import TabPanel from './tab-panel'
import UserTable from './user-table'
import WorkoutTable from './workout-table'

type Props = {}

const TableContainer = (props: Props) => {
  const [value, setValue] = useState<number>(0)

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue)
  }

  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    }
  }
  return (
    <Box width={'100%'}>
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="basic tabs example">
        <Tab label="Användare" {...a11yProps(0)} />
        <Tab label="Träningspass" {...a11yProps(1)} />
      </Tabs>
      <TabPanel value={value} index={0}>
        <UserTable />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <WorkoutTable />
      </TabPanel>
    </Box>
  )
}

export default TableContainer
