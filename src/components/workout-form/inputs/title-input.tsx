import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { Dispatch } from "react";
import { FormInput } from "../../../lib/workout-form/transformers";
import { Action, FormInputs } from "../../../reducers/workoutReducer";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  title: FormInput;
};

const TitleInput = ({ title, dispatch, loading }: Props) => {
  return (
    <FormControl fullWidth>
      <InputLabel id="type-label" >Workout</InputLabel>
      <Select
        disabled={loading}
        onChange={(e) =>
          dispatch({ type: FormInputs.title, payload: e.target.value })
        }
        label="Workout"
        labelId="type-label"
        id="type"
        value={title.input}>
        <MenuItem value={'bodypump'}>Bodypump</MenuItem>
        <MenuItem value={'buildandburn'}>Bygg och bränn</MenuItem>
        <MenuItem value={'circletraining'}>Cirkelträning</MenuItem>
        <MenuItem value={'gym'}>Gym</MenuItem>
        <MenuItem value={'opengym'}>Open gym</MenuItem>
        <MenuItem value={'running'}>Löpning</MenuItem>
        <MenuItem value={'spinning'}>Spinning</MenuItem>
      </Select>
    </FormControl>
  );
};

export default TitleInput;
