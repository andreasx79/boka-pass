import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { Dispatch, useState, RefObject } from "react";
import { FormInput } from "../../../lib/workout-form/transformers";
import { Action, FormInputs } from "../../../reducers/workoutReducer";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  type: FormInput;
  handleErrorRefs: RefObject<(() => void)[]>;
};

const TitleInput = ({ handleErrorRefs, type, dispatch, loading }: Props) => {
  const [error, setError] = useState(false);
  const [message, setMessage] = useState("");
  const handleError = () => {
    setError(type.error);
    setMessage(type.message);
  };
  handleErrorRefs.current?.push(handleError);
  return (
    <FormControl fullWidth>
      <InputLabel id="type-label">Pass</InputLabel>
      <Select
        error={error}
        disabled={loading}
        onChange={(e) => {
          dispatch({ type: FormInputs.type, payload: e.target.value });
          handleError();
        }}
        label="Workout"
        labelId="type-label"
        id="type"
        value={type.input}>
        <MenuItem value={"bodypump"}>Bodypump</MenuItem>
        <MenuItem value={"buildandburn"}>Bygg och bränn</MenuItem>
        <MenuItem value={"circletraining"}>Cirkelträning</MenuItem>
        <MenuItem value={"gym"}>Gym</MenuItem>
        <MenuItem value={"opengym"}>Open gym</MenuItem>
        <MenuItem value={"running"}>Löpning</MenuItem>
        <MenuItem value={"spinning"}>Spinning</MenuItem>
      </Select>
      <FormHelperText error={error}>{message}</FormHelperText>
    </FormControl>
  );
};

export default TitleInput;
