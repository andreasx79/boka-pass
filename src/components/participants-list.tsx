import { List, ListItem } from "@mui/material";
import React from "react";
import { Participant } from "../providers/workouts";

type Props = {
  participants: Participant[];
  admin: boolean;
  handleClick: () => void;
};

const ParticipantsList = ({ participants, admin, handleClick }: Props) => {
  return (
    <List>
      <ListItem></ListItem>
    </List>
  );
};

export default ParticipantsList;
