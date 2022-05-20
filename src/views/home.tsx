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
  const { loading, workouts, workoutDates} = useWorkouts()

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
        { workoutDates.map((wDate, key) => <h1>{wDate}</h1>)}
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