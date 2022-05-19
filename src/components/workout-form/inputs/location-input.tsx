import { FormControl, InputLabel, OutlinedInput } from "@mui/material";
import React, { Dispatch } from "react";
import { FormInput } from "../../../hooks/workoutForm";
import { Action, FormInputs } from "../../../reducers/workoutReducer";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  location: FormInput;
};

const LocationInput = ({ dispatch, loading, location }: Props) => {
  return (
    <FormControl fullWidth variant="outlined">
      <InputLabel htmlFor="location" error={false}>
        Plats
      </InputLabel>

      <OutlinedInput
        id="location"
        label="plats"
        value={location.input}
        maxRows={4}
        onChange={(e) =>
          dispatch({ type: FormInputs.location, payload: e.target.value })
        }
        disabled={loading}
        error={false}
      />
    </FormControl>
  );
};

export default LocationInput;
