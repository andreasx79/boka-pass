import { Add } from '@mui/icons-material'
import { 
  Box, 
  Divider, 
  List, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  ListSubheader 
} from '@mui/material'

import { useAuth } from '../../providers/auth'

export default function AccountAdmins() {
  const { admin } = useAuth()

  return admin ? <>
    <Divider />

    <Box mt={2}>
      <List 
        subheader={<ListSubheader disableSticky
          sx={{ backgroundColor: 'transparent' }}
      >Administratörer</ListSubheader>}>
        <ListItemButton onClick={() => console.log('add admin')}>
          <ListItemIcon>
            <Add color="primary" />
          </ListItemIcon>
          <ListItemText
            primary="Lägg till administratör"
            color="primary"
          />
        </ListItemButton>
      </List>
    </Box>
  </> : null
}
