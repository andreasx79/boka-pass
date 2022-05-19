import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../core/providers/auth";
import { useWorkouts, Workout } from "../../providers/workouts";
import LogicWorkout from "./logic-workout";

import {
  createWorkout,
  getInitWorkoutFormModel,
  updateWorkout,
  WorkoutFormModel,
} from "../../hooks/workoutForm";
import { collection } from "firebase/firestore";
import { firestore } from "../../core";

type Props = {
  initWorkout?: Workout;
};

//fetch firebase workout, check if exists and pass down default form values
const FirebaseWorkout = ({ initWorkout }: Props) => {
  const [edit, setEdit] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const workouts = useWorkouts();

  const handleSubmit = async (workoutForm: WorkoutFormModel) => {
    let workout: Workout;
    if (initWorkout) {
      workout = updateWorkout(workoutForm, initWorkout);
    } else {
      workout = createWorkout(workoutForm);
    }

    const query = collection(firestore, "/workouts");

    return new Promise((res) => setTimeout(res, 5000));
  };
  let workoutForm: WorkoutFormModel;

  if (initWorkout) {
    //   check if should be edit or create new
    setEdit(true);
    workoutForm = getInitWorkoutFormModel(initWorkout);
  } else {
    workoutForm = getInitWorkoutFormModel();
  }

  return (
    <LogicWorkout
      onSubmit={handleSubmit}
      workoutForm={workoutForm}
      edit={edit}></LogicWorkout>
  );

  // eslint-disable-next-line
};

export default FirebaseWorkout;
