import { FormControl, InputLabel, OutlinedInput } from "@mui/material";
import React, { Dispatch, useEffect, useState } from "react";
import { FormInput } from "../../../hooks/workoutForm";
import { Action, FormInputs } from "../../../reducers/workoutReducer";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  body: FormInput;
};

const BodyInput = ({ dispatch, loading, body }: Props) => {
  const [error, setError] = useState(false);

  return (
    <FormControl fullWidth variant="outlined">
      <InputLabel
        sx={{ backgroundColor: "white" }}
        htmlFor="body"
        error={false}>
        Beskrivning
      </InputLabel>

      <OutlinedInput
        multiline
        id="body"
        label="body"
        value={body.input}
        minRows={3}
        maxRows={3}
        onChange={(e) =>
          dispatch({ type: FormInputs.body, payload: e.target.value })
        }
        disabled={loading}
        error={false}
      />
    </FormControl>
  );
};

export default BodyInput;
