import { Add } from "@mui/icons-material";
import { Box, List, ListItemButton, ListItemIcon, ListItemText, ListSubheader } from "@mui/material";

export default function AccountAdmins() {
  return (
    <Box mt={2} mb={8}>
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
  )
}
