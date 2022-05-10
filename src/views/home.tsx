import { 
  Box, 
  Container,
  Fab,
  Grid,
} from '@mui/material'
import { Add } from '@mui/icons-material'

import src from '../assets/ssk.png'
import Loading from './loading'
import HomeWorkout from '../components/home-workout'
import { useAuth } from '../providers/auth'
import { useWorkouts } from '../providers/workouts'
import HomeAdd from '../components/home-add'

export default function Home() {
  const { admin } = useAuth()
  const { loading, error, workouts } = useWorkouts()

  if (loading) return <Loading/>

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

      <Grid container spacing={2} justifyContent="center">
        {workouts.map((workout, key) => 
          <Grid key={key} item xs={12} sm={6} md={4} lg={3}>
            <HomeWorkout workout={workout} />
          </Grid>
        )}
      </Grid>

      <Box sx={{ height: admin ? 104 : 72 }} />

      <HomeAdd />
    </Container>
  )
}
