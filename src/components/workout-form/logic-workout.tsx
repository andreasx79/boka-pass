import React, { useReducer, useState } from "react";
import { WorkoutFormModel } from "../../hooks/workoutForm";
import workoutReducer from "../../reducers/workoutReducer";
import ViewWorkout from "./view-workout";

type Props = {
  onSubmit: (workoutForm: WorkoutFormModel) => Promise<any>;
  workoutForm: WorkoutFormModel;
  edit: boolean;
};

//Set up form with default values. Handle submit
const LogicWorkout = ({ onSubmit, workoutForm, edit }: Props) => {
  const [workout, dispatch] = useReducer(workoutReducer, workoutForm);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    await onSubmit(workout)
      .then(() => {
        console.log("Workout skapad?", workout);
      })
      .catch((err) => {
        console.log("Något fel");
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <ViewWorkout
      onSubmit={handleSubmit}
      dispatch={dispatch}
      edit={edit}
      loading={loading}
      workout={workout}></ViewWorkout>
  );
};

export default LogicWorkout;
