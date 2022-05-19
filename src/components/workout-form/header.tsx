import { ArrowBack, Clear, Delete } from "@mui/icons-material";
import { Grid, IconButton, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import React, { Dispatch } from "react";
import { Action, FormInputs } from "../../reducers/workoutReducer";

type Props = {
  edit: boolean;
  dispatch: Dispatch<Action>;
};

const Header = ({ edit, dispatch }: Props) => {
  return (
    <Grid
      container
      minWidth={100}
      justifyContent={"space-between"}
      textAlign="center"
      paddingBottom={3}>
      <Grid item xs={2}>
        <IconButton
          component={RouterLink}
          to="/"
          aria-label="back"
          size="large">
          <ArrowBack />
        </IconButton>
      </Grid>
      <Grid item xs={8}>
        <Typography variant="h4">
          {edit ? "Redigera pass" : "Skapa pass"}
        </Typography>
      </Grid>

      <Grid item xs={2}>
        <IconButton
          onClick={(e) => dispatch({ type: FormInputs.clear, payload: null })}
          aria-label="clear"
          size="large">
          <Delete color="error" />
        </IconButton>
      </Grid>
    </Grid>
  );
};

export default Header;
