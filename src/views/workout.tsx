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
}
