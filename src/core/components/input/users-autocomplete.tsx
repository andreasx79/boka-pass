import { Autocomplete, ListItem, ListItemText, TextField } from "@mui/material";

import { PublicUser } from "../../../providers/users";

interface UsersAutocompleteProps {
  id: string;
  label: string;
  users: PublicUser[];
  usersLoading: boolean;
  usersError: string;
  componentLoading: boolean;
  onChangeCallback: (e: any, v: any) => void;
}

export default function UsersAutocomplete(props: UsersAutocompleteProps) {
  const id = props.id;
  const label = props.label;
  const users = props.users;
  const usersLoading = props.usersLoading;
  const usersError = props.usersError;
  const componentLoading = props.componentLoading;
  const onChangeCallback = props.onChangeCallback;

  const compareUsers = (userOne: PublicUser, userTwo: PublicUser) => {
    return (
      userOne.uid === userTwo.uid &&
      userOne.displayName === userTwo.displayName &&
      userOne.email === userTwo.email &&
      userOne.phoneNumber === userTwo.phoneNumber
    );
  };

  return (
    <Autocomplete
      disabled={componentLoading}
      loading={usersLoading || usersError != null}
      loadingText={usersError != null ? usersError : "loading.."}
      multiple
      id={id}
      options={users}
      getOptionLabel={(user: PublicUser) => user.displayName}
      isOptionEqualToValue={(option, value) => compareUsers(option, value)}
      onChange={onChangeCallback}
      renderInput={(params) => (
        <TextField
          {...params}
          variant="outlined"
          label={label}
          placeholder={label}
        />
      )}
      renderOption={(props, option: PublicUser) => {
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
}
