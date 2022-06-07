import {
  Box,
  Divider,
  ListItemText,
  Typography,
} from '@mui/material'
import { useParams } from 'react-router-dom'
import { FormatDateShort, GetTimeSpan } from '../hooks/timestamp'
import { useWorkouts } from '../providers/workouts'
import { GetImage } from '../assets/workout-image-provider'
import AppHeader, { SetWorkoutHeader } from '../components/app-header'

type Props = {
  window?: () => Window;
};

export default function DetailedWorkout({ window }: Props) {
  const { workouts } = useWorkouts();
  const { id } = useParams();
  const [workout] = workouts.filter((w) => w.id === id).map((w, key) => w);

  return (
    <Box sx={{ maxWidth: "25rem", margin: "0 auto" }}>
      <AppHeader path={`/workout/${id}`} workout={workout}/>
      <Box
        sx={{
          maxWidth: "100%",
        }}
      >
        <Box
          sx={{
            maxWidth: "100%",
            marginTop: "2rem",
            display: "flex",
            justifyContent: "start",
          }}
        >
          <Box
            sx={{
              backgroundImage: `url(${GetImage(workout)})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: "100% 100%",
              width: "100%",
              height: "300px",
            }}
          >
          <Box sx={{
            display: "flex",
            flexDirection: "column",
            height: '100%',
            width: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            color: 'white'}}>
            <Typography
          sx={{
            fontWeight: "bold",
            fontSize: "3rem",
            margin: "auto",
            color: "White"
          }}
          >
            {SetWorkoutHeader(workout)}
            </Typography> 
      </Box>
        </Box>
          </Box>
          <Box sx={{ margin: "1.5rem 0 0 2rem" }}>
            <Typography sx={{ fontSize: "1rem", fontWeight: "bold" }}>
            {FormatDateShort(workout.date.toDate())}{" "}
            </Typography>
            <Typography sx={{ fontSize: "1.3rem", fontWeight: "bold", marginBottom: "1rem" }}>
              {GetTimeSpan(workout.startTime, workout.endTime)}
            </Typography>
            <Typography sx={{ fontSize: "1.1rem", marginBottom: "1rem" }}>
              {workout.body}
            </Typography>
            <Typography sx={{ fontSize: "1.1rem", marginBottom: "1rem" }}>
              {" "}
              Plats: {workout.location}
            </Typography>
            <Typography sx={{ fontSize: "1rem" }}>
              {" "}
              {workout.gear.length > 0 && `Ta med : ${workout.gear})`}{" "}
            </Typography>
            <Divider variant="fullWidth" sx={{margin:"0.5rem 0 0.5rem 0"}}/>
            <Typography sx={{ fontSize: "1rem", fontWeight: "bold" }}>
              {" "}
              {`Deltagare (${workout.participantsCount}/${workout.numberOfPlaces})`}{" "}
            </Typography>
            <Typography>
              {workout.participantsList.map(
                ({ displayName, email, phone }, key) => (
                  <ListItemText
                    key={key}
                    primary={displayName ? displayName : email}
                    secondary={phone && phone}
                    primaryTypographyProps={{
                      marginTop: ".5rem",
                      fontSize: ".9rem",
                    }}
                  />
                )
              )}
              {workout.participantsList.map(
                ({ displayName, email, phone }, key) => (
                  <ListItemText
                    key={key}
                    primary={displayName ? displayName : email}
                    secondary={phone && phone}
                    primaryTypographyProps={{
                      marginTop: ".5rem",
                      fontSize: ".9rem",
                    }}
                  />
                )
              )}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}