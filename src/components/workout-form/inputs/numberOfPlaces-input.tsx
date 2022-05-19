import { FormControl, InputLabel, OutlinedInput } from "@mui/material";
import React, { Dispatch } from "react";
import { FormInput } from "../../../hooks/workoutForm";
import { Action, FormInputs } from "../../../reducers/workoutReducer";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  numberOfPlaces: FormInput;
};

const NumberOfPlacesInput = ({ dispatch, loading, numberOfPlaces }: Props) => {
  return (
    <FormControl fullWidth>
      <InputLabel htmlFor="numberOfPlaces">Deltagare</InputLabel>
      <OutlinedInput
        disabled={loading}
        inputProps={{
          style: { textAlign: "center" },
          min: 0,
        }}
        type="number"
        id="numberOfPlaces"
        value={numberOfPlaces.input}
        label="Deltagare"
        onChange={(e) =>
          dispatch({
            type: FormInputs.numberOfPlaces,
            payload: e.target.value,
          })
        }
      />
    </FormControl>
  );
};

export default NumberOfPlacesInput;
