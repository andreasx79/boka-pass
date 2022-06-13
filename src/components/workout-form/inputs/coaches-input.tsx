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
      options={users.filter((user) => user.isCoach)}
      freeSolo
      value={coaches.input as PublicUser[]}
      getOptionLabel={(option: any) => option.displayName}
      onChange={(e, v: PublicUser[]) => {
        dispatch({
          type: FormInputs.coaches,
          payload: v,
        });
      }}
      renderTags={(values: readonly PublicUser[], getTagProps) => {
        return values.map((option: PublicUser, index: number) => {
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
          <ListItem {...props} key={option.uid}>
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
