import { 
  Box, 
  Container,
  Grid,
} from '@mui/material'

import src from '../assets/ssk.png'
import Loading from '../core/views/loading'
import HomeWorkout from '../components/home-workout'
import { useAuth } from '../core/providers/auth'
import { useWorkouts } from '../providers/workouts'
import HomeAdd from '../components/home-add'
import cygni from '../assets/cygni-website-logo.png'

export default function Home() {
  const { admin } = useAuth()
  const { loading, workouts } = useWorkouts()

  if (loading) return <Loading/>

  return (
    <Container>
      <Box sx={{
        display: 'flex',
        justifyContent: 'center',
        marginY: 4,
      }}>
        <Box sx={{
          width: 96,
          height: 96
        }}>
          <img
            style={{ maxWidth: '100%' }}
            src={src}
            alt="Sunderby Sportklubb"
          />
        </Box>
      </Box>

      <Grid container spacing={2} justifyContent="center">
        {workouts.map((workout, key) => 
          <Grid key={key} item xs={12} sm={6} md={4} lg={3}>
            <HomeWorkout workout={workout} />
          </Grid>
        )}
      </Grid>
      
      <Box sx={{
        display: 'flex',
        justifyContent: 'center',
        marginTop: 4,
      }}>
        <Box sx={{
          width: 96
        }}>
          <img
            style={{ maxWidth: '100%' }}
            src={cygni}
            alt="Cygni part of Accenture"
          />
        </Box>
      </Box>

      <Box sx={{ height: admin ? 104 : 72 }} />

      <HomeAdd />
    </Container>
  )
}
