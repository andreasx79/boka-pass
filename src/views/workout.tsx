import { Navigate } from "react-router-dom";
import FirebaseWorkout from "../components/workout-form/firebase-workout";

import { useAuth } from "../core/providers/auth";

export default function Workout() {
  const { admin } = useAuth();
  if (!admin) {
    return <Navigate to={"/"} />;
  }
  return <FirebaseWorkout></FirebaseWorkout>;
}
