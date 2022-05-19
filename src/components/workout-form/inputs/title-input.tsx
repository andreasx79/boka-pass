import { FormControl, InputLabel, OutlinedInput } from "@mui/material";
import React, { Dispatch, useState } from "react";
import { FormInput } from "../../../hooks/workoutForm";
import { Action, FormInputs } from "../../../reducers/workoutReducer";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  title: FormInput;
};

const TitleInput = ({ title, dispatch, loading }: Props) => {
  return (
    <FormControl fullWidth variant="outlined">
      <InputLabel htmlFor="title" error={false}>
        Rubrik
      </InputLabel>

      <OutlinedInput
        // key={title.input}
        inputProps={{ maxLength: 50 }}
        id="title"
        label="Rubrik"
        value={title.input}
        onChange={(e) =>
          dispatch({ type: FormInputs.title, payload: e.target.value })
        }
        disabled={loading}
        error={false}
      />
    </FormControl>
  );
};

export default TitleInput;
