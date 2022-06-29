import { Clear } from '@mui/icons-material'
import {
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material'
import { useState } from 'react'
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
  const [open, setOpen] = useState(false)

  const handleOpen = () => {
    setOpen(true)
  }

  const handleCancel = () => {
    setOpen(false)
  }

  const handleProceed = async () => {
    setLoading(true)
    setOpen(false)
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
            <IconButton onClick={handleOpen}>
              {loading ? (
                <CircularProgress size={25} />
              ) : (
                <Clear color="error" />
              )}
            </IconButton>
          </ListItemSecondaryAction>
        )}
      </>
      <Dialog
        open={open}
        keepMounted
        onClose={handleCancel}
        onBackdropClick={handleCancel}
        aria-describedby="alert-dialog-cancel-participant"
      >
        <DialogTitle>{'Avboka deltagare'}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-cancel-participant">
            Vill du verkligen avboka {participant.displayName}?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancel}>Avbryt</Button>
          <Button color="error" onClick={handleProceed}>
            Avboka
          </Button>
        </DialogActions>
      </Dialog>
    </ListItem>
  )
}

export default ParticipantsListItem
