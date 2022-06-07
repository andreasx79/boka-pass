import {
  Container,
  Paper,
  Grid,
  Button,
  CircularProgress,
} from "@mui/material";
import React, { Dispatch, RefObject } from "react";
import loading from "../../core/views/loading";
import {
  FormInput,
  WorkoutFormModel,
} from "../../lib/workout-form/transformers";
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
import CoachInput from "./inputs/coaches-input";
import Loading from "../../core/views/loading";

type Props = {
  dispatch: Dispatch<Action>;
  onSubmit: () => void;
  onDelete: () => void;
  workout: WorkoutFormModel;
  edit: boolean;
  loading: boolean;
  handleErrorRefs: RefObject<(() => void)[]>;
};

const ViewWorkout = ({
  handleErrorRefs,
  onDelete,
  dispatch,
  onSubmit,
  workout,
  edit,
  loading,
}: Props) => {
  return (
    <Container maxWidth="xs" sx={{ position: "relative" }}>
      <Paper sx={{ padding: 5 }}>
        <Header onDelete={onDelete} edit={edit} />
        <Grid container spacing={2} flexDirection={"column"}>
          <Grid item>
            <TitleInput
              handleErrorRefs={handleErrorRefs}
              title={workout[FormInputs.title]}
              dispatch={dispatch}
              loading={loading}
            />
          </Grid>
          <Grid item>
            <BodyInput
              handleErrorRefs={handleErrorRefs}
              body={workout[FormInputs.body]}
              dispatch={dispatch}
              loading={loading}
            />
          </Grid>
          <Grid container item spacing={2}>
            <Grid item xs={6}>
              <NumberOfPlacesInput
                handleErrorRefs={handleErrorRefs}
                dispatch={dispatch}
                loading={loading}
                numberOfPlaces={workout[FormInputs.numberOfPlaces]}
              />
            </Grid>
            <Grid item xs={6}>
              <DateInput
                handleErrorRefs={handleErrorRefs}
                date={workout[FormInputs.date]}
                dispatch={dispatch}
                loading={loading}
              />
            </Grid>
            <Grid item xs={6}>
              <TimeInput
                handleErrorRefs={handleErrorRefs}
                type={FormInputs.startTime}
                dispatch={dispatch}
                loading={loading}
                startTime={workout[FormInputs.startTime]}
                endTime={workout[FormInputs.endTime]}
              />
            </Grid>
            <Grid item xs={6}>
              <TimeInput
                handleErrorRefs={handleErrorRefs}
                type={FormInputs.endTime}
                dispatch={dispatch}
                loading={loading}
                startTime={workout[FormInputs.startTime]}
                endTime={workout[FormInputs.endTime]}
              />
            </Grid>
            <Grid item xs={6}>
              <CollectionTimeInput
                handleErrorRefs={handleErrorRefs}
                dispatch={dispatch}
                loading={loading}
                collectionTime={workout[FormInputs.collectionTime]}
              />
            </Grid>
            <Grid item xs={6}>
              <RegistrationTimeInput
                handleErrorRefs={handleErrorRefs}
                dispatch={dispatch}
                loading={loading}
                registrationTime={workout[FormInputs.registrationTime]}
              />
            </Grid>
          </Grid>
          <Grid item>
            <LocationInput
              handleErrorRefs={handleErrorRefs}
              dispatch={dispatch}
              loading={loading}
              location={workout[FormInputs.location]}
            />
          </Grid>
          <Grid item>
            <GearInput
              handleErrorRefs={handleErrorRefs}
              dispatch={dispatch}
              loading={loading}
              gear={workout[FormInputs.gear]}
            />
          </Grid>
          {
            <Grid item>
              <CoachInput
                dispatch={dispatch}
                loading={loading}
                coaches={workout[FormInputs.coaches]}
              />
            </Grid>
          }
          <Grid item container justifyContent={"space-between"}>
            <Grid item>
              <Button
                disabled={loading}
                variant="outlined"
                color="error"
                onClick={(e) =>
                  dispatch({ type: FormInputs.clear, payload: null })
                }
              >
                Återställ
              </Button>
            </Grid>
            <Grid item>
              <Button
                disabled={loading}
                variant="outlined"
                onClick={(e) => onSubmit()}
              >
                {loading ? <CircularProgress /> : "Spara"}
              </Button>
            </Grid>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ViewWorkout;
