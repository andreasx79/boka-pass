import { NoPhotography } from "@mui/icons-material";
import { Box } from "@mui/material";

import { useAuth } from "../providers/auth";

export default function AccountImage() {
  const { user } = useAuth()

  return (
    <Box 
        sx={{
          display: 'flex',
          justifyContent: 'center'
        }}
        mt={4}
        mb={2}
      >
        <Box
          sx={{
            width: 128,
            height: 128,
            borderRadius: '50%',
            overflow: 'hidden'
          }}
        >
          {user!.photoURL
            ? <img
                style={{ width: '100%', height: '100%' }}
                src={user!.photoURL}
                alt={user!.displayName ?? 'Unknown'}
              />
            : <NoPhotography />
          }
        </Box>
      </Box>
  )
}
