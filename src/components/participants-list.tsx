import { List, ListSubheader, Typography } from '@mui/material'
import { doc, deleteDoc } from 'firebase/firestore'
import { firestore } from '../core'
import { Workout } from '../providers/workouts'
import ParticipantsListItem from './participants-list-item'
import { useUserHasWorkoutEditPermission } from '../hooks/permissions'

type Props = {
  workout: Workout
}

const ParticipantsList = ({ workout }: Props) => {
  const editPermission = useUserHasWorkoutEditPermission(workout)
  const { participantsList, numberOfPlaces, id } = workout
  const handleRemoveParticipant = async (participantId: string) => {
    const docRef = doc(
      firestore,
      `/workouts/${id}/participants/${participantId}`
    )
    return deleteDoc(docRef)
  }
  return (
    <List
      subheader={
        <ListSubheader
          disableSticky
          sx={{ padding: 0, backgroundColor: 'transparent' }}>
          <Typography sx={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
            {`Deltagare (${participantsList.length}/${numberOfPlaces})`}{' '}
          </Typography>
        </ListSubheader>
      }>
      {participantsList.map((participant) => {
        return (
          <ParticipantsListItem
            key={participant.uid}
            participant={participant}
            editPermission={editPermission}
            onRemoveParticipant={handleRemoveParticipant}
          />
        )
      })}
    </List>
  )
}

export default ParticipantsList
