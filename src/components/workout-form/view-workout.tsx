import { Container, Paper, Grid, Button } from "@mui/material";
import React, { Dispatch } from "react";
import loading from "../../core/views/loading";
import { WorkoutFormModel } from "../../hooks/workoutForm";
import { Action, FormInputs } from "../../reducers/workoutReducer";
import BodyInput from "./inputs/body-input";

import Header from "./header";
import CollectionTimeInput from "./inputs/collectionTime-input";
import DateInput from "./inputs/date-input";
import GearInput from "./inputs/gear-input";
import LocationInput from "./inputs/location-input";
import NumberOfPlacesInput from "./inputs/numberOfPlaces-input";
import RegistrationTimeInput from "./inputs/registrationTime-Input";
import TimeInput from "./inputs/time-input";
import TitleInput from "./inputs/title-input";
import InvitesInput from "./inputs/invites-input";

type Props = {
  dispatch: Dispatch<Action>;
  onSubmit: () => void;
  workout: WorkoutFormModel;
  edit: boolean;
  loading: boolean;
};

const ViewWorkout = ({ dispatch, onSubmit, workout, edit, loading }: Props) => {
  return (
    <Container maxWidth="xs" sx={{ position: "relative" }}>
      <Paper sx={{ padding: 5 }}>
        <Header dispatch={dispatch} edit={edit} />
        <Grid container spacing={2} flexDirection={"column"}>
          <Grid item>
            <TitleInput
              title={workout[FormInputs.title]}
              dispatch={dispatch}
              loading={loading}
            />
          </Grid>
          <Grid item>
            <BodyInput
              body={workout[FormInputs.body]}
              dispatch={dispatch}
              loading={loading}
            />
          </Grid>
          <Grid container item spacing={2}>
            <Grid item xs={6}>
              <NumberOfPlacesInput
                dispatch={dispatch}
                loading={loading}
                numberOfPlaces={workout[FormInputs.numberOfPlaces]}
              />
            </Grid>
            <Grid item xs={6}>
              <DateInput
                date={workout[FormInputs.date]}
                dispatch={dispatch}
                loading={loading}
              />
            </Grid>
            <Grid item xs={6}>
              <TimeInput
                type={FormInputs.startTime}
                dispatch={dispatch}
                loading={loading}
                startTime={workout[FormInputs.startTime]}
                endTime={workout[FormInputs.endTime]}
              />
            </Grid>
            <Grid item xs={6}>
              <TimeInput
                type={FormInputs.endTime}
                dispatch={dispatch}
                loading={loading}
                startTime={workout[FormInputs.startTime]}
                endTime={workout[FormInputs.endTime]}
              />
            </Grid>
            <Grid item xs={6}>
              <CollectionTimeInput
                dispatch={dispatch}
                loading={loading}
                collectionTime={workout[FormInputs.collectionTime]}
              />
            </Grid>
            <Grid item xs={6}>
              <RegistrationTimeInput
                dispatch={dispatch}
                loading={loading}
                registrationTime={workout[FormInputs.registrationTime]}
              />
            </Grid>
          </Grid>
          <Grid item>
            <LocationInput
              dispatch={dispatch}
              loading={loading}
              location={workout[FormInputs.location]}
            />
          </Grid>
          <Grid item>
            <GearInput
              dispatch={dispatch}
              loading={loading}
              gear={workout[FormInputs.gear]}
            />
          </Grid>
          <Grid item>
            <InvitesInput
              dispatch={dispatch}
              loading={loading}
              invites={workout[FormInputs.invites]}
            />
          </Grid>
          <Grid item container justifyContent={"space-between"}>
            <Grid item>
              <Button variant="outlined" color="error">
                Återställ
              </Button>
            </Grid>
            <Grid item>
              <Button variant="outlined" onClick={(e) => onSubmit()}>
                Spara
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ViewWorkout;
