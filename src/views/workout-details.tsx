import {
  Box,
  Button,
  CircularProgress,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material'
import { useParams } from 'react-router-dom'
import {
  GetDisplayDate,
  GetTimeSpan,
  HasWorkoutFinished,
} from '../hooks/timestamp'
import { useWorkouts } from '../providers/workouts'
import { GetImage } from '../assets/workout-image-provider'
import AppHeader, { SetWorkoutHeader } from '../components/app-header'

import {
  People,
  PermIdentity,
  LocationOn,
  AccessTime,
  Info,
  Backpack,
  FiberManualRecord,
} from '@mui/icons-material'
import { useAuth } from '../core/providers/auth'
import { deleteDoc, doc, setDoc, Timestamp } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { firestore } from '../core'
import ParticipantsList from '../components/participants-list'
import Loading from '../core/views/loading'

type Props = {
  window?: () => Window
}

function getLength(start: Date, end: Date) {
  var diff = (end.getTime() - start.getTime()) / 1000
  diff /= 60
  return Math.abs(Math.round(diff))
}

export default function DetailedWorkout({ window }: Props) {
  const { workouts } = useWorkouts()
  const { id } = useParams()
  const [workout] = workouts.filter((w) => w.id === id).map((w, key) => w)
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [inParticipantsList, setInParticipantsList] = useState(false)
  const spotsAvailable = workout.participantsCount < workout.numberOfPlaces
  const isRegistrationOpen =
    Timestamp.now() <
    Timestamp.fromMillis(
      (workout.startTime.seconds - workout.registrationTime * 3600) * 1000
    )
  const isBookable =
    spotsAvailable &&
    !IsWorkoutInProgress() &&
    !HasWorkoutFinished(workout.endTime.toDate()) &&
    isRegistrationOpen

  function IsWorkoutInProgress() {
    const now = new Date()
    return now <= workout.endTime.toDate() && now >= workout.startTime.toDate()
  }

  const handleCheck = async () => {
    setLoading(true)
    const docRef = doc(
      firestore,
      'workouts',
      workout.id,
      'participants',
      user!.uid
    )
    if (inParticipantsList) await deleteDoc(docRef)
    else
      await setDoc(docRef, {
        uid: user!.uid,
        displayName: user!.displayName,
        email: user!.email,
        phone: user!.phoneNumber,
        createdAt: Timestamp.now(),
      })
  }

  useEffect(() => {
    const arr = workout.participantsList.map(({ uid }) => uid)
    arr.includes(user!.uid)
      ? setInParticipantsList(true)
      : setInParticipantsList(false)
    setLoading(false)
    // eslint-disable-next-line
  }, [workout.participantsList])

  if (!workout) {
    return <Loading />
  }

  return (
    <Box sx={{ maxWidth: '25rem', margin: '0 auto' }}>
      <AppHeader path={`/workout/${id}`} workout={workout} />
      <Box
        sx={{
          maxWidth: '100%',
        }}
      >
        <Box
          sx={{
            maxWidth: '100%',
            marginTop: '2rem',
            display: 'flex',
            justifyContent: 'start',
          }}
        >
          <Box
            sx={{
              backgroundImage: `url(${GetImage(workout.type)})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: '100% 100%',
              width: '100%',
              height: '300px',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                width: '100%',
                backgroundColor: 'rgba(0, 0, 0, 0.3)',
                color: 'white',
              }}
            >
              <Typography
                sx={{
                  display: 'flex',
                  flexGrow: 1,
                  fontWeight: 'bold',
                  fontSize: '3rem',
                  margin: '6.3rem auto',
                  color: 'White',
                }}
              >
                {SetWorkoutHeader(workout.type)}
              </Typography>
            </Box>
          </Box>
        </Box>
        <Box
          sx={{
            margin: '1rem 0 0 1.5rem',
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <Box
            sx={{
              marginTop: '.2rem',
            }}
          >
            <Typography sx={{ fontSize: '1.3rem', fontWeight: 'bold' }}>
              {GetDisplayDate(workout.date.toDate(), true)}
            </Typography>
            <Typography
              sx={{
                fontSize: '1.3rem',
                fontWeight: 'bold',
                marginBottom: '1rem',
              }}
            >
              {GetTimeSpan(workout.startTime, workout.endTime)}
            </Typography>
          </Box>
          <Box>
            {loading ? (
              <CircularProgress
                sx={{
                  margin: '0 2.5rem 0 0',
                }}
              />
            ) : (
              <Button
                disableRipple
                onClick={handleCheck}
                variant={inParticipantsList ? 'outlined' : 'contained'}
                sx={{
                  fontSize: '1rem',
                  margin: '0 1rem 0 0',
                  width: '6rem',
                  height: '2.5rem',
                }}
              >
                {inParticipantsList ? 'avboka' : 'boka'}
              </Button>
            )}
          </Box>
        </Box>

        <Box
          sx={{
            width: '100%',
            display: 'flex',
            flexGrow: 1,
            marginLeft: '1.5rem',
          }}
        >
          <List dense disablePadding>
            <ListItem disablePadding sx={{ margin: 0 }}>
              <ListItemButton sx={{ padding: 0 }}>
                <ListItemIcon sx={{ minWidth: '2rem' }}>
                  <AccessTime />
                </ListItemIcon>
                <ListItemText
                  sx={{ fontSize: '1.2rem' }}
                  disableTypography
                  primary={`${getLength(
                    workout.startTime.toDate(),
                    workout.endTime.toDate()
                  )}min`}
                />
              </ListItemButton>
            </ListItem>
            {workout.collectionTime > 0 && (
              <ListItem disablePadding>
                <ListItemButton sx={{ padding: 0 }}>
                  <ListItemIcon sx={{ minWidth: '2rem' }}>
                    <FiberManualRecord />
                  </ListItemIcon>
                  <ListItemText
                    primaryTypographyProps={{ fontSize: '1.2rem' }}
                    primary={`Samling ${workout.collectionTime}min innan start`}
                  />
                </ListItemButton>
              </ListItem>
            )}
            {workout.registrationTime > 0 && (
              <ListItem disablePadding>
                <ListItemButton sx={{ padding: 0 }}>
                  <ListItemIcon sx={{ minWidth: '2rem' }}>
                    <FiberManualRecord />
                  </ListItemIcon>
                  <ListItemText
                    primaryTypographyProps={{ fontSize: '1.2rem' }}
                    primary={`Boka senast ${workout.registrationTime}h innan start`}
                  />
                </ListItemButton>
              </ListItem>
            )}
            <ListItem disablePadding>
              <ListItemButton sx={{ padding: 0 }}>
                <ListItemIcon sx={{ minWidth: '2rem' }}>
                  <People />
                </ListItemIcon>
                <ListItemText
                  primaryTypographyProps={{ fontSize: '1.2rem' }}
                  primary={`${workout.participantsCount}/${workout.numberOfPlaces} deltagare`}
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton sx={{ padding: 0 }}>
                <ListItemIcon sx={{ minWidth: '2rem' }}>
                  <PermIdentity />
                </ListItemIcon>
                <ListItemText
                  primaryTypographyProps={{ fontSize: '1.2rem' }}
                  primary={
                    workout.coaches?.length > 0 ? (
                      <>
                        Coach:{' '}
                        {workout.coaches.map((c, i) => (
                          <span key={i}>
                            {c.displayName}
                            {i + 1 !== workout.coaches.length && ','}{' '}
                          </span>
                        ))}
                      </>
                    ) : (
                      'Ej angivet'
                    )
                  }
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton sx={{ padding: 0 }}>
                <ListItemIcon sx={{ minWidth: '2rem' }}>
                  <LocationOn />
                </ListItemIcon>
                <ListItemText
                  primaryTypographyProps={{ fontSize: '1.2rem' }}
                  primary={workout.location}
                />
              </ListItemButton>
            </ListItem>
            {workout.gear.length > 0 && (
              <ListItem disablePadding>
                <ListItemButton sx={{ padding: 0 }}>
                  <ListItemIcon sx={{ minWidth: '2rem' }}>
                    <Backpack />
                  </ListItemIcon>
                  <ListItemText
                    primaryTypographyProps={{ fontSize: '1.2rem' }}
                    primary={
                      workout.gear.length > 0 && (
                        <>
                          Ta med{' '}
                          {workout.gear.map((g, index) => {
                            return (
                              <span key={index}>
                                {g}
                                {index + 1 !== workout.gear.length && ','}{' '}
                              </span>
                            )
                          })}{' '}
                        </>
                      )
                    }
                  />
                </ListItemButton>
              </ListItem>
            )}
            {workout.body.length > 0 && (
              <ListItem disablePadding>
                <ListItemButton sx={{ padding: 0 }}>
                  <ListItemIcon sx={{ minWidth: '2rem' }}>
                    <Info />
                  </ListItemIcon>
                  <ListItemText
                    primaryTypographyProps={{ fontSize: '1.2rem' }}
                    primary={workout.body}
                  />
                </ListItemButton>
              </ListItem>
            )}
          </List>
        </Box>

        <Box sx={{ margin: '1.5rem 0 0 2rem' }}>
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
