import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { 
  Box, 
  Container,
  Fab
} from '@mui/material'

import src from '../assets/ssk.png'
import { Add } from '@mui/icons-material'

export default function Workout() {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  return (
    <Container>
      <Box sx={{
        display: 'flex',
        justifyContent: 'center',
        marginY: 4,
      }}>
        <Box sx={{
          width: 128,
          height: 128
        }}>
          <img
            src={src}
            alt="Sunderby Sportklubb"
          />
        </Box>
      </Box>

      <Box>
        
      </Box>

      <Box sx={{
        position: 'fixed',
        bottom: 28,
        left: 'calc(50% - 28px)',
        zIndex: 100
      }}>
        <Fab color="primary" aria-label="add">
          <Add />
        </Fab>
      </Box>
    </Container>
  )
}
