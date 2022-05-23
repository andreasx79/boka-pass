import React, { RefObject, useReducer, useRef, useState } from "react";
import {
  FormInput,
  WorkoutFormModel,
} from "../../lib/workout-form/transformers";
import workoutReducer, { FormInputs } from "../../reducers/workoutReducer";
import ViewWorkout from "./view-workout";
import { useNavigate } from "react-router-dom";
import { Workout } from "../../providers/workouts";
import { validateAll } from "../../lib/workout-form/validators";

type Props = {
  onSubmit: (workoutForm: WorkoutFormModel) => Promise<Workout>;
  onDelete: () => Promise<any>;
  workoutForm: WorkoutFormModel;
  edit: boolean;
};

//Set up form with default values. Handle submit
const LogicWorkout = ({ onDelete, onSubmit, workoutForm, edit }: Props) => {
  const handleErrorRefs: RefObject<(() => void)[]> = useRef(new Array());
  const [workout, dispatch] = useReducer(workoutReducer, workoutForm);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    const errors = validateAll(workout);
    handleErrorRefs.current?.forEach((handleError) => {
      handleError();
    });
    if (errors.length > 0) {
      setLoading(false);
      return;
    }

    try {
      const resWorkout = await onSubmit(workout);
      navigate(`/workout/${resWorkout.id}`);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      const res = await onDelete();
      navigate("/");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ViewWorkout
      handleErrorRefs={handleErrorRefs}
      onDelete={handleDelete}
      onSubmit={handleSubmit}
      dispatch={dispatch}
      edit={edit}
      loading={loading}
      workout={workout}></ViewWorkout>
  );
};

export default LogicWorkout;
