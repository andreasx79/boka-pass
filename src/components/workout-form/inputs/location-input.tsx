import { Dispatch, RefObject, useState } from "react";
import { FormControl, InputLabel, TextField } from "@mui/material";
import { FormInput } from "../../../lib/workout-form/transformers";
import { Action, FormInputs } from "../../../reducers/workoutReducer";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  location: FormInput;
  handleErrorRefs: RefObject<(() => void)[]>;
};

const LocationInput = ({
  handleErrorRefs,
  dispatch,
  loading,
  location,
}: Props) => {
  const [error, setError] = useState(false);
  const [message, setMessage] = useState("");
  const handleError = () => {
    setError(location.error);
    setMessage(location.message);
  };
  handleErrorRefs.current?.push(handleError);

  return (
    <FormControl fullWidth variant="outlined">
      <InputLabel htmlFor="location" error={error}></InputLabel>
      <TextField
        variant="outlined"
        id="location"
        label="Plats"
        value={location.input}
        maxRows={4}
        onChange={(e) =>
          dispatch({ type: FormInputs.location, payload: e.target.value })
        }
        onBlur={handleError}
        disabled={loading}
        error={error}
        helperText={message}
      />
    </FormControl>
  );
};

export default LocationInput;
