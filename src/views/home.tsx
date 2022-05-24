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
import { FormatDate, FormatDateFull } from '../hooks/timestamp'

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
      <Box sx={{
         display: 'flex',
        justifyContent: 'center',
        flexDirection: 'column',
        }}>
        { workoutDates.map((wDate, key) => (
         <Grid key={key} container spacing={1} justifyContent="flex-start">
          <Grid item xs={12}><h3>{FormatDateFull(wDate)}</h3> </Grid>
           { workouts
          .filter(w => FormatDate(w.date.toDate()) === FormatDate(wDate))
          .sort((a, b) => a.date > b.date ? 1 : -1).map((workout, key) => ( 
          <Grid key={key} item xs={12} sm={6}>
            <HomeWorkout workout={workout} />
          </Grid>))}
        </Grid>))}
         </Box>
      <Box sx={{ height: admin ? 104 : 72 }} />
      <HomeAdd />
    </Container>
  )
}