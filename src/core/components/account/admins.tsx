import { ChangeEvent, useState } from 'react'

import { httpsCallable } from 'firebase/functions'
import { Add } from '@mui/icons-material'
import { 
  Box, 
  Button, 
  Collapse, 
  Divider, 
  FormControl, 
  InputLabel, 
  List, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  ListSubheader, 
  OutlinedInput,
  Stack
} from '@mui/material'

import { useAuth } from '../../providers/auth'
import { functions } from '../..'


export default function AccountAdmins() {
  const { admin } = useAuth()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [input, setInput] = useState('')
  const addAdmin = httpsCallable(functions, 'makeAdmin')


  const handleChange = (e: ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setInput(e.target.value)
  }
  
  const handleClose = () => {
    setInput('')
    setOpen(!open)
  }

  const handleSave = async () => {
    setLoading(true)
    addAdmin({email: input})
    setLoading(false)
    handleClose()
  }

  return admin ? <>
    <Divider />
    <Box mt={2}>
      <List 
        subheader={<ListSubheader disableSticky
          sx={{ backgroundColor: 'transparent' }}
      >Administratörer</ListSubheader>}>
        <ListItemButton onClick={() => !open && setOpen(!open)}>
        { !open && <ListItemIcon>
            <Add color="primary" />
          </ListItemIcon> }
          <ListItemText
            primary="Lägg till administratör"
            color="primary"
          />
        </ListItemButton>
      </List>
      <Collapse in={open} timeout="auto" unmountOnExit>
          <Box mt={2}>
            <FormControl fullWidth variant="outlined">
              <InputLabel 
                htmlFor={'Email'}
              >
                Email
              </InputLabel>
              <OutlinedInput
                id={'Email'}
                type={'text'}
                label={'Email'}
                value={input}
                onChange={handleChange}
                disabled={loading}
              />
            </FormControl>
          </Box>
        <Stack mt={2} direction="row" spacing={1} justifyContent="flex-end">
          <Button onClick={handleClose} color="error">Avbryt</Button>
          <Button onClick={handleSave}>Spara</Button>
        </Stack>
      </Collapse>
    </Box>
  </> : null
}