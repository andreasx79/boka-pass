import { Box, Container, Divider, Grid, Typography } from '@mui/material'

import src from '../assets/ssk.png'
import srcDark from '../assets/loggoDarkMode.png'
import Loading from '../core/views/loading'
import HomeWorkout from '../components/home-workout'
import { useAuth } from '../core/providers/auth'
import { useWorkouts, Workout } from '../providers/workouts'
import HomeAdd from '../components/home-add'
import { GetDisplayDate } from '../hooks/timestamp'
import Filter from '../components/filter/filter'
import { useFilters } from '../providers/filterprovider'

export default function Home() {
  const { user, admin } = useAuth()
  const { loading, workoutsOnDate } = useWorkouts()
  const { filters } = useFilters()

  const filterWorkout = (w: Workout) => {
    let matched: boolean[] = []
    filters.forEach((filter) => {
      if (filter.filteredData.length < 1) {
        matched.push(true)
      } else if (filter.filteredData.some((f) => filter.filterMatchCallBack(w, f))) {
        matched.push(true)
      } else {
        matched.push(false)
      }
    })
    
    return matched.every((m) => m === true)
  }

  if (loading) return <Loading />

  return (
    <Container>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: 4,
        }}
      >
        <Box
          sx={{
            width: 45,
            height: 45,
          }}
        >
          <img
            style={{ maxWidth: '100%' }}
            src={user?.theme === 'light' ? src : srcDark}
            alt="Sunderby Sportklubb"
          />
        </Box>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          flexDirection: 'column',
        }}
      >
        <Filter />
        <Divider />
        {workoutsOnDate.length > 0 ? (
          workoutsOnDate
            .filter(
              (wd) =>
                wd.date >=
                new Date(
                  new Date().getFullYear(),
                  new Date().getMonth(),
                  new Date().getDate()
                )
            )
            .map((wd) => {
              let _workouts = wd.workouts.filter((w) => filterWorkout(w))
              if (_workouts.length > 0)
                return { date: wd.date, workouts: _workouts }
              else return null
            })
            .filter((wd) => wd != null)
            .map((wd, key) => (
              <Grid key={key} container spacing={1} justifyContent="flex-start">
                <Grid item xs={12}>
                  <h3>{GetDisplayDate(wd!.date)}</h3>{' '}
                </Grid>
                {wd!.workouts.map((w, key) => (
                  <Grid key={key} item xs={12} sm={6}>
                    <HomeWorkout workout={w} />
                  </Grid>
                ))}
              </Grid>
            ))
        ) : (
          <Typography
            sx={{ textAlign: 'center', marginTop: '2rem', fontWeight: 'bold' }}
          >
            För närvarande inga pass att visa
          </Typography>
        )}
      </Box>
      <Box sx={{ height: admin ? 104 : 72 }} />
      <HomeAdd />
    </Container>
  )
}
