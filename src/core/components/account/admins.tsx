import { useState } from "react";

import { httpsCallable } from "firebase/functions";
import { Add } from "@mui/icons-material";
import {
  Box,
  Button,
  Collapse,
  Divider,
  FormControl,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Stack,
} from "@mui/material";

import { useAuth } from "../../providers/auth";
import { functions } from "../..";
import { PublicUser, useUsers } from "../../../providers/users";
import UsersAutocomplete from "../input/users-autocomplete";

export default function AccountAdmins() {
  const { admin } = useAuth();

  const { usersExt, loading: usersLoading, error: usersError } = useUsers();

  const [openAdmin, setOpenAdmin] = useState(false);
  const [inputAdmin, setInputAdmin] = useState<string[]>([]);
  const [loadingAdmin, setLoadingAdmin] = useState(false);
  const addAdmins = httpsCallable(functions, "makeAdmins");

  const [openCoach, setOpenCoach] = useState(false);
  const [inputCoach, setInputCoach] = useState<string[]>([]);
  const [loadingCoach, setLoadingCoach] = useState(false);
  const addCoaches = httpsCallable(functions, "makeCoaches");

  const handleCloseAdmin = () => {
    setInputAdmin([]);
    setOpenAdmin(!openAdmin);
  };

  const handleSaveAdmin = async () => {
    setLoadingAdmin(true);
    await addAdmins({ uids: inputAdmin });
    setLoadingAdmin(false);
    handleCloseAdmin();
  };

  const handleCloseCoach = () => {
    setInputCoach([]);
    setOpenCoach(!openCoach);
  };

  const handleSaveCoach = async () => {
    setLoadingCoach(true);
    await addCoaches({ uids: inputCoach });
    setLoadingCoach(false);
    handleCloseCoach();
  };

  if (!admin) return null;

  return (
    <>
      <Divider />
      <Box mt={2}>
        <List
          subheader={
            <ListSubheader
              disableSticky
              sx={{ backgroundColor: "transparent" }}
            >
              Administratörer
            </ListSubheader>
          }
        >
          <Collapse in={!openAdmin} timeout="auto" unmountOnExit>
            <ListItemButton
              onClick={() => {
                setOpenAdmin(!openAdmin);
                setOpenCoach(false);
              }}
            >
              <ListItemIcon>
                <Add color="primary" />
              </ListItemIcon>
              <ListItemText primary="Lägg till administratör" color="primary" />
            </ListItemButton>
          </Collapse>
          <Collapse in={openAdmin} timeout="auto" unmountOnExit>
            <Box>
              <FormControl fullWidth variant="outlined">
                <UsersAutocomplete
                  id="admins"
                  label="Administratör"
                  users={usersExt.filter((user) => !user.isAdmin)}
                  usersLoading={usersLoading}
                  usersError={usersError!}
                  componentLoading={loadingAdmin}
                  onChangeCallback={function (e: any, v: PublicUser[]): void {
                    setInputAdmin(v.map((user: PublicUser) => user.uid));
                  }}
                />
                <Stack
                  mt={2}
                  direction="row"
                  spacing={1}
                  justifyContent="flex-end"
                >
                  <Button onClick={handleCloseAdmin} color="error">
                    Avbryt
                  </Button>
                  <Button onClick={handleSaveAdmin}>Spara</Button>
                </Stack>
              </FormControl>
            </Box>
          </Collapse>
          <Collapse in={!openCoach} timeout="auto" unmountOnExit>
            <ListItemButton
              onClick={() => {
                setOpenCoach(!openCoach);
                setOpenAdmin(false);
              }}
            >
              <ListItemIcon>
                <Add color="primary" />
              </ListItemIcon>
              <ListItemText primary="Lägg till tränare" color="primary" />
            </ListItemButton>
          </Collapse>
          <Collapse in={openCoach} timeout="auto" unmountOnExit>
            <Box>
              <FormControl fullWidth variant="outlined">
                <UsersAutocomplete
                  id="coaches"
                  label="Tränare"
                  users={usersExt.filter((user) => !user.isCoach)}
                  usersLoading={usersLoading}
                  usersError={usersError!}
                  componentLoading={loadingCoach}
                  onChangeCallback={function (e: any, v: PublicUser[]): void {
                    setInputCoach(v.map((user: PublicUser) => user.uid));
                  }}
                />
                <Stack
                  mt={2}
                  direction="row"
                  spacing={1}
                  justifyContent="flex-end"
                >
                  <Button onClick={handleCloseCoach} color="error">
                    Avbryt
                  </Button>
                  <Button onClick={handleSaveCoach}>Spara</Button>
                </Stack>
              </FormControl>
            </Box>
          </Collapse>
        </List>
      </Box>
    </>
  );
}
