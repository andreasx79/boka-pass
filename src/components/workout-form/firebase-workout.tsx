import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth, User } from "../../core/providers/auth";
import { useWorkouts, Workout } from "../../providers/workouts";
import LogicWorkout from "./logic-workout";

import {
  createWorkout,
  getInitWorkoutFormModel,
  updateWorkout,
  WorkoutFormModel,
} from "../../lib/workout-form/transformers";
import {
  collection,
  deleteDoc,
  doc,
  DocumentData,
  DocumentReference,
  getDoc,
  setDoc,
} from "firebase/firestore";
import { firestore } from "../../core";
import Loading from "../../core/views/loading";
import { CollectionsBookmarkOutlined } from "@mui/icons-material";

type Props = {};

//fetch firebase workout from params, if exists and is admin set as default, otherwise empty form
const FirebaseWorkout = (props: Props) => {
  const { id } = useParams();
  const [edit, setEdit] = useState(false);
  const [loading, setLoading] = useState(true);
  const [initWorkout, setInitWorkout] = useState<Workout>();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const findWorkout = async () => {
      if (id) {
        const workoutReference: DocumentReference = doc(
          firestore,
          "workouts",
          id
        );
        const workoutDoc = await getDoc(workoutReference);
        const workout: Workout = workoutDoc.data() as Workout;
        if (workout && workout.id === id && workout.admin.uid === user?.uid) {
          setEdit(true);
          setInitWorkout(workout);
        } else {
          navigate("/workout");
        }
      }
      setLoading(false);
    };
    findWorkout();
  }, [edit]);

  const handleSubmit = async (workoutForm: WorkoutFormModel) => {
    let workout: Workout;
    let workoutRef: DocumentReference;
    if (initWorkout) {
      workout = updateWorkout(workoutForm, initWorkout);
      workoutRef = doc(firestore, "workouts", workout.id);
    } else {
      workoutRef = doc(collection(firestore, "workouts"));
      workout = createWorkout(workoutForm, user as User, workoutRef.id);
    }
    return setDoc(workoutRef, workout, { merge: true }).then(() => {
      setInitWorkout(workout);
      setEdit(true);
      return workout;
    });
  };

  const handleDelete = async () => {
    const workoutRef = doc(firestore, "workouts", id as string);
    return deleteDoc(workoutRef);
  };
  if (loading) {
    return <Loading></Loading>;
  }
  return (
    <LogicWorkout
      onDelete={handleDelete}
      onSubmit={handleSubmit}
      workoutForm={getInitWorkoutFormModel(initWorkout)}
      edit={edit}></LogicWorkout>
  );
};

export default FirebaseWorkout;
