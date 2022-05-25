import { useEffect, useState } from "react"
import { deleteDoc, doc, setDoc, Timestamp } from "firebase/firestore"
import { Link as RouterLink } from "react-router-dom"
import { 
  Check, 
  Edit, 
  ExpandLess, 
  ExpandMore, 
  NotInterested, 
  People, 
  QuestionMark 
} from "@mui/icons-material"
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  CircularProgress,
  Collapse,
  colors,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography
} from "@mui/material"

import useTimestamp, { GetTimeFromDate } from '../hooks/timestamp'
import { Workout } from "../providers/workouts"
import { useAuth } from "../core/providers/auth"
import { firestore } from "../core/"


export default function HomeWorkout({ 
  workout: {
    id,
    title, 
    createdAt, 
    updatedAt,
    body,
    startTime,
    endTime,
    participantsCount,
    participantsList,
    numberOfPlaces,
    admin: {
      uid,
      displayName,
      photoURL
    }
  }
}: { workout: Workout }) {
  const { user, admin } = useAuth()
  const [loading, setLoading] = useState(false)
  const [check, setCheck] = useState(false)
  const [open, setOpen] = useState(false)
  const [partArr, setPartArr] = useState<string[]>([])
  const c = useTimestamp(createdAt)
  const u = useTimestamp(updatedAt)

  const handleCheck = async () => {
    /* const { data, error, loading} = useHook({
      path: '/users',
      where: [
        ['uid', '==', '123'],
        ['public', '==', 'true']
      ],
      orderBy: [
        ['uid', 'asc']
      ]
    }) */

    setLoading(true)
    const docRef = doc(firestore, 'workouts', id, 'participants', user!.uid)
    if (check) 
      await deleteDoc(docRef)
    else
      await setDoc(docRef, {
        uid: user!.uid,
        displayName: user!.displayName,
        email: user!.email,
        phone: user!.phoneNumber,
        createdAt: Timestamp.now()
      })
  }

  function getTimeSpan() {
    let s = GetTimeFromDate(startTime.toDate())
    const e = GetTimeFromDate(endTime.toDate())
    const startSplit= s.split(':')
    const endSplit= e.split(':')
    const zero = '0'

    if (startSplit[0].length === 1) startSplit[0] = zero.concat(startSplit[0])
    if (startSplit[1].length === 1) startSplit[1] = zero.concat(startSplit[1])
    if (endSplit[0].length === 1) endSplit[0] = zero.concat(endSplit[0])
    if (endSplit[1].length === 1) endSplit[1] = zero.concat(endSplit[1])

    return `Kl ${startSplit[0]}:${startSplit[1]}-${endSplit[0]}:${endSplit[1]}`
  }

  useEffect(() => {
    const arr = participantsList.map(({ uid }) => uid)
    setPartArr(arr)
    arr.includes(user!.uid) ? setCheck(true) : setCheck(false)
    setLoading(false)
  // eslint-disable-next-line
  }, [participantsList])

  return (
    <Card >
      <CardHeader
        avatar={!admin && (
          partArr.includes(user!.uid) ? (
            <Avatar sx={{ 
              bgcolor: '#0D00FE'
            }} aria-label="recipe">
              <Check />
            </Avatar>
          ) : (
            participantsCount >= numberOfPlaces ? (
              <Avatar sx={{ 
                bgcolor: colors.red[400]
              }} aria-label="recipe">
                <NotInterested />
              </Avatar>
            ) : (
              <Avatar sx={{ 
                bgcolor: colors.orange[400]
              }} aria-label="recipe">
                <QuestionMark />
              </Avatar>
            )
          )
        )}
        title={<Typography sx={{fontWeight: 'bold', fontSize: '1rem'}}>{title}</Typography>}
        subheader={<Typography sx={{fontWeight: 'bold', fontSize: '1rem'}}>{getTimeSpan()}</Typography>}
        action={
          admin && user!.uid === uid ? (
            <IconButton 
              aria-label="edit"
              component={RouterLink}
              to={`/workout/${id}`}
            >
              <Edit />
            </IconButton>
          ) : (
            loading ? (
              <CircularProgress />
            ) : (
              check
                ?   <Button onClick={handleCheck} variant="text" color="error">Avboka</Button>
                :   <Button onClick={handleCheck} variant="text">Boka</Button>
            )
          )
        }
      />
      <CardContent sx={{ paddingTop: 0, paddingBottom: 1 }}>
        <Typography variant="body1">
          {body}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }} mt={body && 1}>
          <Avatar sx={{ width: 24, height: 24 }} alt={displayName} src={photoURL} />
          <Typography variant="body2" ml={1}>
            {`${displayName} (`}
              {updatedAt > createdAt 
                ? `Edit: ${u.day.number}/${u.month.number} -${u.year.short}`
                : `${c.day.number}/${c.month.number} -${c.year.short}`
              }
            {')'}
          </Typography>
        </Box>
      </CardContent>

      {participantsList.length > 0 ? <>
        <ListItemButton onClick={() => setOpen(!open)}>
          <ListItemIcon>
            <People sx={{ 
              color: participantsList.length >= numberOfPlaces
                ? colors.red[500]
                : colors.green[500]
            }} />
          </ListItemIcon>
          <ListItemText 
            primary={`${participantsCount}/${numberOfPlaces} deltagare`}
            sx={{
              color: participantsList.length >= numberOfPlaces
                ? colors.red[500]
                : colors.green[500]
            }}
          />
          {open ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding dense>
            {participantsList.map(({ displayName, email, phone }, key) => 
              <ListItemButton key={key}>
                <ListItemText 
                  primary={displayName ? displayName : email}
                  secondary={phone && phone}
                />
              </ListItemButton>
            )}
          </List>
        </Collapse>
      </> : (
        <ListItem>
          <ListItemIcon>
            <People />
          </ListItemIcon>
          <ListItemText 
            primary={`0/${numberOfPlaces} deltagare`}
            color={colors.green[400]}
          />
        </ListItem>
      )}
    </Card>
  )
}
