import React, { useEffect, useState } from 'react'
import { deleteDoc, doc, setDoc, Timestamp } from 'firebase/firestore'
import { Link as RouterLink } from 'react-router-dom'
import { People, PermIdentity, LocationOn } from '@mui/icons-material'
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardHeader,
  CircularProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  useTheme,
} from '@mui/material'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import { GetTimeFromDate, HasWorkoutFinished } from '../hooks/timestamp'
import { Workout } from '../providers/workouts'
import { useAuth } from '../core/providers/auth'
import { firestore } from '../core/'
import { SetWorkoutHeader } from './app-header'
import { GetImage } from '../assets/workout-image-provider'

export default function HomeWorkout({
  workout: {
    id,
    type,
    coaches,
    startTime,
    endTime,
    participantsCount,
    participantsList,
    numberOfPlaces,
    registrationTime,
    location,
  },
}: {
  workout: Workout
}) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [inParticipantsList, setInParticipantsList] = useState(false)
  const { palette } = useTheme()
  const isRegistrationOpen =
    Timestamp.now() <
    Timestamp.fromMillis((startTime.seconds - registrationTime * 3600) * 1000)
  const spotsAvailable = participantsCount < numberOfPlaces
  const isBookable = !inParticipantsList && spotsAvailable && !IsWorkoutInProgress() && !HasWorkoutFinished(endTime.toDate()) && isRegistrationOpen

  const handleCheck = async () => {
    setLoading(true)
    const docRef = doc(firestore, 'workouts', id, 'participants', user!.uid)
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

  function IsWorkoutInProgress() {
    const now = new Date()
    return now <= endTime.toDate() && now >= startTime.toDate()
  }

  function getStartTime() {
    let s = GetTimeFromDate(startTime.toDate())
    const startSplit = s.split(':')
    const zero = '0'

    if (startSplit[0].length === 1) startSplit[0] = zero.concat(startSplit[0])
    if (startSplit[1].length === 1) startSplit[1] = zero.concat(startSplit[1])

    return `${startSplit[0]}:${startSplit[1]}`
  }

  function getLength() {
    var diff =
      (endTime.toDate().getTime() - startTime.toDate().getTime()) / 1000
    diff /= 60
    return Math.abs(Math.round(diff))
  }

  useEffect(() => {
    const arr = participantsList.map(({ uid }) => uid)
    arr.includes(user!.uid)
      ? setInParticipantsList(true)
      : setInParticipantsList(false)
    setLoading(false)
    // eslint-disable-next-line
  }, [participantsList])

  return (
    <Card sx={{ display: 'flex' }}>
      <CardActionArea component={RouterLink} to={`/workouts/${id}`}>
        <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          <CardHeader
            title={
              <Typography sx={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
                {SetWorkoutHeader(type).toUpperCase()}
              </Typography>
            }
          />
          <CardContent sx={{ paddingTop: 0, paddingBottom: '1.2rem' }}>
            <Box sx={{ width: '100%', display: 'flex', flexGrow: 1 }}>
              <List dense disablePadding>
                <ListItem disablePadding sx={{ margin: 0 }}>
                  <ListItemButton sx={{ padding: 0 }}>
                    <ListItemIcon sx={{ minWidth: '2rem' }}>
                      <AccessTimeIcon sx={{ fontSize: '1.2rem' }} />
                    </ListItemIcon>
                    <ListItemText
                      sx={{ fontSize: '.8rem' }}
                      disableTypography
                      primary={
                        isBookable
                          ? `${getLength()} min`
                          : `Kl ${getStartTime()}, ${getLength()} min`
                      }
                    />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton sx={{ padding: 0 }}>
                    <ListItemIcon sx={{ minWidth: '2rem' }}>
                      <People sx={{ fontSize: '1.2rem' }} />
                    </ListItemIcon>
                    <ListItemText
                      sx={{ fontSize: '.8rem', padding: 0 }}
                      disableTypography
                      primary={`${participantsCount}/${numberOfPlaces}`}
                    />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton sx={{ padding: 0 }}>
                    <ListItemIcon sx={{ minWidth: '2rem' }}>
                      <PermIdentity sx={{ fontSize: '1.2rem' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        coaches?.length > 0 ? (
                          <>
                            {coaches.map((c, i) => (
                              <span key={i}>
                                {c.displayName}
                                {i + 1 !== coaches.length && ','}{' '}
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
                      <LocationOn sx={{ fontSize: '1.2rem' }} />
                    </ListItemIcon>
                    <ListItemText primary={location} />
                  </ListItemButton>
                </ListItem>
              </List>
            </Box>
          </CardContent>
        </Box>
      </CardActionArea>
      <Box
        sx={{
          backgroundColor: 'yellow',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      ></Box>
      
        <Box
          sx={{
            backgroundImage: `url(${GetImage(type)})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            maxWidth: '6.5rem',
            minWidth: '6.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {' '}
          {isBookable && !HasWorkoutFinished(endTime.toDate()) && !loading && (
            <Button
              disableRipple
              onClick={() => handleCheck() }
              variant="contained"
              sx={{
                fontSize: '1.5rem',
                display: 'flex',
                justifyContent: 'center',
                alignSelf: 'center',
                margin: '0 auto',
                width: '6.5rem',
                height: '2.5rem',
              }}
            >
              {getStartTime()}
            </Button>
          )}
          { loading ? <CircularProgress/> : isRegistrationOpen ? (
            <Box
              sx={{
                backgroundColor: inParticipantsList
                  ? palette.primary.main
                  : spotsAvailable
                  ? 'transparent'
                  : palette.primary.main,
                display: 'flex',
                flexGrow: 1,
                width: '6.5rem',
                opacity: inParticipantsList
                  ? '85%'
                  : spotsAvailable
                  ? '100%'
                  : '85%',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Box
              onClick={() => isBookable && handleCheck()  }
                sx={{
                  fontSize: isBookable? '2.6rem' : '1.8rem' ,
                  fontWeight: 'bold',
                  color: inParticipantsList
                    ? palette.primary.contrastText
                    : spotsAvailable
                    ? 'white'
                    : palette.primary.contrastText,
                  transform: 'rotate(-90deg)',
                  cursor: isBookable ? 'pointer' : 'default'
                }}
              >
                {inParticipantsList
                  ? 'BOKAD'
                  : spotsAvailable
                  ? IsWorkoutInProgress()
                    ? ''
                    : 'BOKA'
                  : 'FULLBOKAD'}
              </Box>
            </Box>
          ) : (
            <Box
              sx={{
                backgroundColor: palette.primary.main,
                display: 'flex',
                flexGrow: 1,
                maxWidth: '6.5rem',
                opacity: inParticipantsList
                  ? '85%'
                  : spotsAvailable
                  ? IsWorkoutInProgress() && isRegistrationOpen
                    ? '50'
                    : '85%'
                  : '85%',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Box
                sx={{
                  fontSize: '1.8rem',
                  fontWeight: 'bold',
                  color: palette.primary.contrastText,
                  transform: 'rotate(-90deg)',
                }}
              >
                { HasWorkoutFinished(endTime.toDate())? 'AVSLUTAD' : IsWorkoutInProgress()? 'PÅGÅENDE' : 'STÄNGT'}
              </Box>
            </Box>
          )}
        </Box>
    </Card>
  )
}
