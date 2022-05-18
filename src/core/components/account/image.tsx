import { 
  AdminPanelSettings, 
  NoPhotography 
} from '@mui/icons-material'
import { 
  Avatar, 
  Box, 
  colors 
} from '@mui/material'

import { useAuth } from '../../providers/auth'

export default function AccountImage() {
  const { user, admin } = useAuth()

  return (
    <Box 
      sx={{
        display: 'flex',
        justifyContent: 'center'
      }}
      pt={4}
      mb={2}
    >
      <Box
        sx={{
          position: 'relative',
          width: 128,
          height: 128,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {!!user 
          ? user!.photoURL
            ? <img
                style={{ 
                  width: '100%', 
                  height: '100%',
                  borderRadius: '50%',
                  overflow: 'hidden'
                }}
                src={user!.photoURL}
                alt={user!.displayName ?? 'Unknown'}
              />
            : <NoPhotography fontSize='large' />
          : 'loading'
        }

        {admin && <Box sx={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          zIndex: 100
        }}>
          <Avatar sx={{ bgcolor: colors.green[500] }}>
            <AdminPanelSettings />
          </Avatar>
        </Box>}
      </Box>
    </Box>
  )
}
