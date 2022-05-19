import { Autocomplete, Chip, TextField } from "@mui/material";
import React, { Dispatch, useEffect, useState } from "react";
import { firestore } from "../../../core";
import { FormInput } from "../../../hooks/workoutForm";
import { Action, FormInputs } from "../../../reducers/workoutReducer";
import {
  collection,
  getDocs,
  onSnapshot,
  query,
  Timestamp,
  where,
} from "firebase/firestore";

type Props = {
  dispatch: Dispatch<Action>;
  loading: boolean;
  invites: FormInput;
};

const InvitesInput = ({ dispatch, loading, invites }: Props) => {
  console.log("asdasdas");
  const [usersLoading, setUsersLoading] = useState(false);
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const loadUsers = async () => {
      setUsersLoading(true);
      const query = collection(firestore, "/users");
      const querySnapshot = await getDocs(query);
      console.log(querySnapshot);
      const users: any = [];
      querySnapshot.forEach((user) => {
        users.push(user);
      });
      setUsersLoading(false);
      setUsers(users);
    };
    loadUsers().catch((err) => {
      console.log(err);
    });
  }, []);

  return (
    <Autocomplete
      disabled={loading}
      multiple
      id="invites"
      options={["jonathan.smedborn@cygni.se", "blabla@hej.se"]}
      freeSolo
      onChange={(e, v) =>
        dispatch({
          type: FormInputs.invites,
          payload: v,
        })
      }
      value={invites.input as string[]}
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
          label="Bjud in"
          placeholder="Bjud in"
        />
      )}
    />
  );
};

export default InvitesInput;
