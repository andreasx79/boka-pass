import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FirebaseWorkout from "../components/workout-form/firebase-workout";

import { useAuth } from "../core/providers/auth";
import { useWorkouts } from "../providers/workouts";

export default function Workout() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user, admin } = useAuth();
  const workouts = useWorkouts();
  console.log(user);
  console.log(admin);
  // if (!admin) {
  //   navigate("/");
  //   return <div>Redirecting</div>;
  // }
  if (id) {
    if (workouts.loading) {
      return <div>Loading...</div>;
    }
    const foundWorkout = workouts.workouts.find(
      (workOut) => workOut.id === id && workOut.admin.uid === user?.uid
    );
    if (foundWorkout) {
      return <FirebaseWorkout initWorkout={foundWorkout}></FirebaseWorkout>;
    } else {
      navigate("/workout");
      return <div>Redirecting</div>;
    }
  } else {
    return <FirebaseWorkout></FirebaseWorkout>;
  }

  /*
  const handleClear = () => setForm(initialFormState)

  return (
    <Container maxWidth="xs" sx={{ position: 'relative' }}>
      <Box mt={1} ml={-1}>
        <IconButton 
          component={RouterLink} 
          to="/"
          aria-label="back" 
          size="large"
        >
          <ArrowBack />
        </IconButton>
      </Box>

      <Box mr={1} sx={{
        position: 'absolute',
        top: 0,
        right: 0
      }}>
        <IconButton
          onClick={handleClear}
          aria-label="clear" 
          size="large"
        >
          <Clear color="error" />
        </IconButton>
      </Box>

      <Box mt={2}>
          <FormControl fullWidth variant="outlined">
            <InputLabel 
              htmlFor="title" 
              error={false}
            >
              Rubrik
            </InputLabel>

            <OutlinedInput
              id="title"
              label="Rubrik"
              value=""
              onChange={handleChange}
              disabled={loading}
              error={false}
            />
          </FormControl>
        </Box>

      {form.inputs.map((input, index) => (
        <Box key={index} mt={2}>
          <FormControl fullWidth variant="outlined">
            <InputLabel 
              htmlFor={`${index}`} 
              error={!input.valid && input.blur}
            >
              {input.label}
            </InputLabel>

            <OutlinedInput
              id={`${index}`}
              type={input.type}
              label={input.label}
              value={input.value}
              onChange={handleChange}
              disabled={loading}
              error={!input.valid && input.blur}
            />
          </FormControl>
        </Box>
      ))}
    </Container>
  )
  */
}