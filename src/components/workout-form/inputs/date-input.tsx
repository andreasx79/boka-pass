import { DatePicker } from "@mui/lab";
import { TextField } from "@mui/material";
import React, { Dispatch, useState } from "react";
import { FormInput } from "../../../hooks/workoutForm";
import { Action, FormInputs } from "../../../reducers/workoutReducer";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  date: FormInput;
};

const DateInput = ({ dispatch, loading, date }: Props) => {
  return (
    <DatePicker
      disabled={loading}
      minDate={new Date()}
      label={"Datum"}
      onChange={(e) => dispatch({ type: FormInputs.date, payload: e })}
      inputFormat="dd/mm/yyyy"
      value={date.input as Date}
      renderInput={(params) => <TextField fullWidth {...params} />}
    />
  );
};

export default DateInput;
