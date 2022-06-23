import { Box, Container, Grid, Typography } from '@mui/material'

import src from '../assets/ssk.png'
import srcDark from '../assets/loggoDarkMode.png'
import Loading from '../core/views/loading'
import HomeWorkout from '../components/home-workout'
import { useAuth } from '../core/providers/auth'
import { useWorkouts } from '../providers/workouts'
import HomeAdd from '../components/home-add'
import { FormatDate, GetDisplayDate } from '../hooks/timestamp'

export default function Home() {
  const { user, admin } = useAuth()
  const { loading, workouts, workoutDates } = useWorkouts()

  if (loading) return <Loading />

  return (
    <Container>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: 4,
        }}>
        <Box
          sx={{
            width: 45,
            height: 45,
          }}>
          <img
            style={{ maxWidth: '100%' }}
            src={user?.theme === 'light'? src : srcDark}
            alt="Sunderby Sportklubb"
          />
        </Box>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          flexDirection: 'column',
        }}>
        {workoutDates.length > 0 ? (
          workoutDates.map((wDate, key) => (
            <Grid key={key} container spacing={1} justifyContent="flex-start">
              <Grid item xs={12}>
                <h4>{GetDisplayDate(wDate)}</h4>{' '}
              </Grid>
              {workouts
                .filter(
                  (w) => FormatDate(w.date.toDate()) === FormatDate(wDate)
                )
                .sort((a, b) => (a.startTime > b.startTime ? 1 : -1))
                .map((workout, key) => (
                  <Grid key={key} item xs={12} sm={6}>
                    <HomeWorkout workout={workout} />
                  </Grid>
                ))}
            </Grid>
          ))
        ) : (
          <Typography
            sx={{ textAlign: 'center', marginTop: '2rem', fontWeight: 'bold' }}>
            För närvarande inga pass att visa
          </Typography>
        )}
      </Box>
      <Box sx={{ height: admin ? 104 : 72 }} />
      <HomeAdd />
    </Container>
  )
}
