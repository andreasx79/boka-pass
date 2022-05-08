import { useEffect, useState } from 'react'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { 
  Box, 
  Container,
  Fab,
  Grid,
} from '@mui/material'
import { Add } from '@mui/icons-material'

import src from '../assets/ssk.png'
import { firestore } from '../firebase'
import Loading from './loading'
import WorkoutCard from '../components/workout-card'
import { useAuth } from '../providers/auth'
import { Workout } from '../models/workout'

export default function Home() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [openDialog, setOpenDialog] = useState(false)

  useEffect(() => {
    setLoading(true)
    const unsub = onSnapshot(query(
      collection(firestore, '/workouts'),
      where('invites', 'array-contains', user!.email)
    ),
      snapshot => {
        setLoading(false)
        snapshot.docChanges().forEach(change => {
          if (change.type === 'added')
            setWorkouts([
              ...workouts,
              { id: change.doc.id,
                ...change.doc.data()
              } as Workout
            ])

          if (change.type === 'modified')
            setWorkouts(workouts.filter(workout => workout.id !== change.doc.id
              ? { id: change.doc.id,
                  ...change.doc.data()
                } as Workout
              : workout
            ))

          if (change.type === 'removed')
            setWorkouts(workouts.filter(workout => workout.id !== change.doc.id))
        })
      },
      error => {
        setLoading(false)
        console.log(error)
      }
    )

    return () => unsub()
  // eslint-disable-next-line
  }, [])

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

      <Box mb={12}>
        <Grid container spacing={2}>
          {workouts.map((workout, key) => 
            <Grid key={key} item xs={12} sm={6} md={4} lg={3}>
              <WorkoutCard workout={workout} />
            </Grid>
          )}
        </Grid>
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
