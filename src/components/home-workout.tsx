import { useEffect, useState } from "react";
import { deleteDoc, doc, setDoc, Timestamp } from "firebase/firestore";
import { Link as RouterLink } from "react-router-dom";
import {
  People,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  CircularProgress,
  IconButton,
  Typography,
} from "@mui/material";
import {
  GetTimeFromDate,
  HasWorkoutFinished,
  IsWorkoutInProgress,
} from "../hooks/timestamp";
import { Workout } from "../providers/workouts";
import { useAuth } from "../core/providers/auth";
import { firestore } from "../core/";
import { SetWorkoutHeader } from "./app-header";

export default function HomeWorkout({
  workout: {
    id,
    type,
    body,
    startTime,
    endTime,
    participantsCount,
    participantsList,
    numberOfPlaces,
    registrationTime,
  },
}: {
  workout: Workout;
}) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [check, setCheck] = useState(false);

  const handleCheck = async () => {
    setLoading(true);
    const docRef = doc(firestore, "workouts", id, "participants", user!.uid);
    if (check) await deleteDoc(docRef);
    else
      await setDoc(docRef, {
        uid: user!.uid,
        displayName: user!.displayName,
        email: user!.email,
        phone: user!.phoneNumber,
        createdAt: Timestamp.now(),
      });
  };

  function getTimeSpan() {
    let s = GetTimeFromDate(startTime.toDate());
    const e = GetTimeFromDate(endTime.toDate());
    const startSplit = s.split(":");
    const endSplit = e.split(":");
    const zero = "0";

    if (startSplit[0].length === 1) startSplit[0] = zero.concat(startSplit[0]);
    if (startSplit[1].length === 1) startSplit[1] = zero.concat(startSplit[1]);
    if (endSplit[0].length === 1) endSplit[0] = zero.concat(endSplit[0]);
    if (endSplit[1].length === 1) endSplit[1] = zero.concat(endSplit[1]);

    return `${startSplit[0]}:${startSplit[1]}-${endSplit[0]}:${endSplit[1]}`;
  }

  useEffect(() => {
    const arr = participantsList.map(({ uid }) => uid);
    arr.includes(user!.uid) ? setCheck(true) : setCheck(false);
    setLoading(false);
    // eslint-disable-next-line
  }, [participantsList]);

  return (
    <Card sx={{backgroundColor: HasWorkoutFinished(endTime.toDate()) ? "default" : "primary"}}>
      <CardHeader
        title={
          <Typography sx={{ fontWeight: HasWorkoutFinished(endTime.toDate()) ? "normal" : "bold" , fontSize: "1rem" }}>
            {SetWorkoutHeader(type)}
          </Typography>
        }
        subheader={
          <Typography sx={{ fontWeight: "bold", fontSize: "1rem" }}>
            { HasWorkoutFinished(endTime.toDate()) ? "" :  getTimeSpan()}
          </Typography>
        }
        action={
          loading ? (
            <CircularProgress />
          ) : check ? (
            <Button onClick={handleCheck} variant="text" color="error">
              Avboka
            </Button>
          ) : Timestamp.now() <
            Timestamp.fromMillis(
              (startTime.seconds - registrationTime * 3600) * 1000
            ) && participantsCount < numberOfPlaces ? (
            <Button onClick={handleCheck} variant="text">
              Boka
            </Button>
          ) : IsWorkoutInProgress(startTime.toDate(), endTime.toDate()) ? (
            <Typography variant="body1" color="default" sx={{ fontSize: "0.85rem", margin: ".5rem", fontWeight: 500 }}>PÅGÅENDE</Typography>
          ) : (
            HasWorkoutFinished(endTime.toDate()) && 
            <IconButton
            aria-label="details"
            component={RouterLink}
            to={`/workouts/${id}`}
          >
            <Typography variant="body1" sx={{ fontSize: "0.9rem", fontWeight: 500 }}>AVSLUTAD</Typography>
          </IconButton>
          )
        }
      />

      { HasWorkoutFinished(endTime.toDate()) ? null : 
      <><CardContent sx={{ paddingTop: 0, paddingBottom: 1 }}>
      <Typography variant="body1">{body}</Typography>
    </CardContent>
      <Box
        sx={{
          display: "flex",
          marginLeft: ".2rem",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <IconButton
          aria-label="details"
          component={RouterLink}
          to={`/workouts/${id}`}
        >
          <Button size="large" sx={{ paddingLeft: "5px" }}>
            LÄS MER
          </Button>
        </IconButton>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            marginRight: "1rem",
          }}
        >
          <People sx={{ marginRight: ".5rem", fontSize: "1.5rem" }} />
          {participantsCount}/{numberOfPlaces}
        </Box>
      </Box> </>}
    </Card>
  );
}
