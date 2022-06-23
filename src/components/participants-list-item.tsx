import { Clear } from '@mui/icons-material'
import {
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
} from '@mui/material'
import React, { useState } from 'react'
import { CircularProgress } from '@mui/material'
import { Participant } from '../providers/workouts'

type Props = {
  participant: Participant
  editPermission: boolean
  onRemoveParticipant: (id: string) => Promise<void>
}

const ParticipantsListItem = ({
  editPermission,
  participant,
  onRemoveParticipant,
}: Props) => {
  const [loading, setLoading] = useState(false)
  const handleRemoveParticipant = async () => {
    setLoading(true)
    try {
      await onRemoveParticipant(participant.uid)
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }

  return (
    <ListItem sx={{ paddingX: 0 }}>
      <>
        <ListItemText
          primary={participant.displayName}
          secondary={editPermission && (participant.phone ?? participant.email)}
        />
        {editPermission && (
          <ListItemSecondaryAction>
            <IconButton onClick={handleRemoveParticipant}>
              {loading ? (
                <CircularProgress size={25} />
              ) : (
                <Clear color="error" />
              )}
            </IconButton>
          </ListItemSecondaryAction>
        )}
      </>
    </ListItem>
  )
}

export default ParticipantsListItem
