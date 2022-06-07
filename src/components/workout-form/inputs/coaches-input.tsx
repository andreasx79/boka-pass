import {
  Autocomplete,
  Chip,
  ListItem,
  ListItemText,
  TextField,
} from "@mui/material";
import { Dispatch } from "react";
import { FormInput } from "../../../lib/workout-form/transformers";
import { Action, FormInputs } from "../../../reducers/workoutReducer";
import { PublicUser, useUsers } from "../../../providers/users";
import { User } from "../../../core/providers/auth";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  coaches: FormInput;
};

const CoachInput = ({ dispatch, loading, coaches }: Props) => {
  const { users, error, loading: usersLoading } = useUsers();

  return (
    <Autocomplete
      disabled={loading}
      loading={usersLoading || error != null}
      loadingText={error != null ? error : "loading.."}
      multiple
      id="coaches"
      options={users}
      freeSolo
      value={coaches.input as PublicUser[]}
      getOptionLabel={(option: any) => option.uid}
      onChange={(e, v: User[]) => {
        dispatch({
          type: FormInputs.coaches,
          payload: v,
        });
      }}
      renderTags={(values: readonly User[], getTagProps) => {
        return values.map((option: User, index: number) => {
          return (
            <Chip
              variant="outlined"
              label={option.displayName}
              {...getTagProps({ index })}
            />
          );
        });
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          variant="outlined"
          label="Tränare"
          placeholder="Tränare"
        />
      )}
      renderOption={(props, option: any) => {
        return (
          <ListItem key={option.uid} {...props}>
            <ListItemText
              primary={option.displayName}
              secondary={option.email}
            ></ListItemText>
          </ListItem>
        );
      }}
    />
  );
};

export default CoachInput;
