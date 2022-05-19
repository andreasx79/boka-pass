import { Autocomplete, Chip, TextField } from "@mui/material";
import React, { Dispatch } from "react";
import { FormInput } from "../../../hooks/workoutForm";
import { Action, FormInputs } from "../../../reducers/workoutReducer";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  gear: FormInput;
};

const GearInput = ({ dispatch, loading, gear }: Props) => {
  return (
    <Autocomplete
      disabled={loading}
      multiple
      id="gear"
      options={utrustning}
      freeSolo
      onChange={(e, v) =>
        dispatch({
          type: FormInputs.gear,
          payload: v,
        })
      }
      value={gear.input as string[]}
      renderTags={(values: readonly string[], getTagProps) => {
        return values.map((option: string, index: number) => {
          return (
            <Chip
              variant="outlined"
              label={option}
              {...getTagProps({ index })}
            />
          );
        });
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          variant="outlined"
          label="Utrustning"
          placeholder="Utrustning"
        />
      )}
    />
  );
};

export default GearInput;
const utrustning: string[] = ["skor", "skridskor", "vattenflaska"];
