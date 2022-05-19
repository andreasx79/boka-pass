import { TimePicker } from "@mui/lab";
import { TextField } from "@mui/material";
import { Timestamp } from "firebase/firestore";
import React, { Dispatch } from "react";
import { FormInput } from "../../../hooks/workoutForm";
import { Action, FormInputs } from "../../../reducers/workoutReducer";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  startTime: FormInput;
  endTime: FormInput;
  type: FormInputs.startTime | FormInputs.endTime;
};

const TimeInput = ({ type, dispatch, loading, startTime, endTime }: Props) => {
  const label = type === FormInputs.startTime ? "Startar" : "Slutar";
  const time = type === FormInputs.startTime ? startTime : endTime;

  return (
    <TimePicker
      ampm={false}
      label={label}
      onChange={(e, v) => {
        dispatch({ type: type, payload: e });
      }}
      value={time.input as Date}
      renderInput={(params) => <TextField {...params} />}
      disabled={loading}
    />
  );
};

export default TimeInput;
