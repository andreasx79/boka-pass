import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, TextField } from "@mui/material";

export default function WorkoutDialog({ 
  open, 
  handleClose,
  handleSubmit
}: {
  open: boolean
  handleClose: () => void
  handleSubmit: (data: any) => void
}) {


  return (
    <Dialog maxWidth="sm" open={open} onClose={handleClose}>
      <DialogTitle>Subscribe</DialogTitle>
      <DialogContent>
        <DialogContentText>
          To subscribe to this website, please enter your email address here. We
          will send updates occasionally.
        </DialogContentText>
        <TextField
          autoFocus
          margin="dense"
          id="name"
          label="Email Address"
          type="email"
          fullWidth
          variant="standard"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Avbryt</Button>
        <Button onClick={handleSubmit}>Spara</Button>
      </DialogActions>
    </Dialog>
  )
}
