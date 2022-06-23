import { Box, Divider, Typography } from '@mui/material'
import { useParams } from 'react-router-dom'
import { GetDisplayDate, GetTimeSpan } from '../hooks/timestamp'
import { useWorkouts } from '../providers/workouts'
import { GetImage } from '../assets/workout-image-provider'
import AppHeader, { SetWorkoutHeader } from '../components/app-header'
import ParticipantsList from '../components/participants-list'
import Loading from '../core/views/loading'

type Props = {
  window?: () => Window
}

export default function DetailedWorkout({ window }: Props) {
  const { workouts } = useWorkouts()
  const { id } = useParams()
  const [workout] = workouts.filter((w) => w.id === id).map((w, key) => w)

  if (!workout) {
    return <Loading />
  }

  return (
    <Box sx={{ maxWidth: '25rem', margin: '0 auto' }}>
      <AppHeader path={`/workout/${id}`} workout={workout} />
      <Box
        sx={{
          maxWidth: '100%',
        }}>
        <Box
          sx={{
            maxWidth: '100%',
            marginTop: '2rem',
            display: 'flex',
            justifyContent: 'start',
          }}>
          <Box
            sx={{
              backgroundImage: `url(${GetImage(workout)})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: '100% 100%',
              width: '100%',
              height: '300px',
            }}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                width: '100%',
                backgroundColor: 'rgba(0, 0, 0, 0.3)',
                color: 'white',
              }}>
              <Typography
                sx={{
                  fontWeight: 'bold',
                  fontSize: '3rem',
                  margin: 'auto',
                  color: 'White',
                }}>
                {SetWorkoutHeader(workout.type)}
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box sx={{ margin: '1.5rem 0 0 2rem' }}>
          <Typography sx={{ fontSize: '1.3rem', fontWeight: 'bold' }}>
            {GetDisplayDate(workout.date.toDate(), true)}
          </Typography>
          <Typography
            sx={{
              fontSize: '1.3rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
            }}>
            {GetTimeSpan(workout.startTime, workout.endTime)}
          </Typography>
          <Typography sx={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
            {workout.body}
          </Typography>
          <Typography sx={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
            {workout.coaches?.length > 0 && (
              <>
                <b>Tränare:</b>{' '}
                {workout.coaches.map((c, i) => (
                  <span key={i}>
                    {c.displayName}
                    {i + 1 !== workout.coaches.length && ','}{' '}
                  </span>
                ))}{' '}
              </>
            )}
          </Typography>
          <Typography sx={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
            <b>Plats:</b> {workout.location}
          </Typography>
          <Typography sx={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
            {workout.registrationTime > 0 && (
              <>
                <b>Boka senast:</b> {workout.registrationTime}h innan start
              </>
            )}
          </Typography>
          <Typography sx={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
            {workout.collectionTime > 0 && (
              <>
                <b>Samling:</b> {workout.collectionTime}min innan start{' '}
              </>
            )}
          </Typography>
          <Typography sx={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
            {workout.gear.length > 0 && (
              <>
                <b>Utrustning:</b>{' '}
                {workout.gear.map((g, index) => {
                  return (
                    <span key={index}>
                      {g}
                      {index + 1 !== workout.gear.length && ','}{' '}
                    </span>
                  )
                })}{' '}
              </>
            )}
          </Typography>
          <Divider variant="fullWidth" sx={{ margin: '0.5rem 0 1rem 0' }} />
          {/* <Typography sx={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
            {`Deltagare (${workout.participantsCount}/${workout.numberOfPlaces})`}
          </Typography> */}
          {/* <Typography sx={{ marginBottom: '5rem' }}>
            {workout.participantsList.map(
              ({ displayName, email, phone }, key) => (
                <ListItemText
                  key={key}
                  primary={displayName ? displayName : email}
                  secondary={phone && phone}
                  primaryTypographyProps={{
                    marginTop: '.5rem',
                    fontSize: '1.1rem',
                  }}
                />
              )
            )}
          </Typography> */}
          <ParticipantsList workout={workout} />
        </Box>
      </Box>
    </Box>
  )
}
