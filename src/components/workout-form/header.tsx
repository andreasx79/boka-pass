import { ArrowBack, Delete } from "@mui/icons-material";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  IconButton,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useParams } from "react-router-dom";
import React, { useState } from "react";
import { useWorkouts } from "../../providers/workouts";

type Props = {
  edit: boolean;
  onDelete: () => void;
};

const Header = ({ edit, onDelete }: Props) => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  const { workouts } = useWorkouts();
  const { id } = useParams();
  const [workout] = workouts.filter((w) => w.id === id).map((w, key) => w);

  return (
    <Box minWidth={100} textAlign="center" paddingBottom={3}>
      <IconButton
        sx={{ position: "absolute", left: 40, top: 30 }}
        component={RouterLink}
        to="/"
        aria-label="back"
        size="large">
        <ArrowBack />
      </IconButton>

      <Typography variant="h4">
        {edit ? "Redigera pass" : "Skapa pass"}
      </Typography>

      {edit && workout.participantsCount<=0 ? (
        <IconButton
          onClick={() => handleOpen()}
          aria-label="delete"
          sx={{ position: "absolute", right: 40, top: 30 }}
          size="large">
          <Delete color="error" />
        </IconButton>
      ) : null}

      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description">
        {/* <DialogTitle id="alert-dialog-title">{"Ta bort pass"}</DialogTitle> */}
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Vill du ta bort passet? Detta går inte att ångra
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} autoFocus>
            Ångra
          </Button>
          <Button>Ta bort</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Header;
