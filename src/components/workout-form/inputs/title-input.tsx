import {
  FormControl,
  InputLabel,
  OutlinedInput,
  TextField,
} from "@mui/material";
import React, { Dispatch, RefObject, useState } from "react";
import { FormInput } from "../../../lib/workout-form/transformers";
import { Action, FormInputs } from "../../../reducers/workoutReducer";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  title: FormInput;
  handleErrorRefs: RefObject<(() => void)[]>;
};

const TitleInput = ({ handleErrorRefs, title, dispatch, loading }: Props) => {
  const [error, setError] = useState(false);
  const [message, setMessage] = useState("");
  const handleError = () => {
    setError(title.error);
    setMessage(title.message);
  };
  handleErrorRefs.current?.push(handleError);
  return (
    <FormControl fullWidth variant="outlined">
      <InputLabel htmlFor="title" error={error}></InputLabel>

      <TextField
        // key={title.input}
        inputProps={{ maxLength: 50 }}
        id="title"
        label="Rubrik"
        value={title.input}
        onChange={(e) =>
          dispatch({ type: FormInputs.title, payload: e.target.value })
        }
        disabled={loading}
        onBlur={handleError}
        error={error}
        helperText={message}
      />
    </FormControl>
  );
};

export default TitleInput;
