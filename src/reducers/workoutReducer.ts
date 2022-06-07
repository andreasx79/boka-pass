import { Timestamp } from "firebase/firestore";
import { useCallback } from "react";
import {
  createWorkout,
  FormInput,
  getInitWorkoutFormModel,
  WorkoutFormModel,
} from "../lib/workout-form/transformers";
import { Workout } from "../providers/workouts";
import {
  bodyValidator,
  dateValidator,
  endTimeValidator,
  gearValidator,
  locationValidator,
  numberOfPlacesValidator,
  startTimeValidator,
  titleValidator,
} from "../lib/workout-form/validators";

export enum FormInputs {
  title = "TITLE",
  type = "TYPE",
  body = "BODY",
  gear = "GEAR",
  date = "DATE",
  numberOfPlaces = "NUMBEROFPLACES",
  participantsCount = "PARTICIPANTSCOUNT",
  startTime = "STARTTIME",
  endTime = "ENDTIME",
  location = "LOCATION",
  collectionTime = "COLLECTIONTIME",
  registrationTime = "REGISTRATIONTIME",
  clear = "CLEAR",
  invites = "INVITES",
}

export const initWorkout: Workout = {
  id: "",
  admin: {
    uid: "",
    displayName: "",
    email: "",
    phone: "",
    photoURL: "",
  },
  type: "circletraining",
  body: "",
  gear: [],
  numberOfPlaces: 0,
  participantsCount: 0,
  participantsList: [],
  invites: [],
  title: "",
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
  date: Timestamp.now(),
  startTime: Timestamp.now(),
  endTime: Timestamp.now(),
  location: "",
  collectionTime: 0,
  registrationTime: 0,
};

export type Action = {
  type: FormInputs;
  payload: number | Date | string | string[] | Workout | null;
};

export default function UseWorkoutFormReducer(
  state: WorkoutFormModel,
  action: Action
): WorkoutFormModel {
  const { type, payload } = action;
  switch (type) {
    case FormInputs.type:
      state[FormInputs.type].input = payload as string;
      return {
        ...state,
      };
    case FormInputs.title:
      state[FormInputs.title].input = payload as string;
      return {
        ...state,
      };
    case FormInputs.body:
      state[FormInputs.body].input = payload as string;
      bodyValidator(state);
      return {
        ...state,
      };
    case FormInputs.gear:
      state[FormInputs.gear].input = payload as string[];
      gearValidator(state);
      return {
        ...state,
      };
    case FormInputs.invites:
      state[FormInputs.invites].input = payload as string[];
      return {
        ...state,
      };
    case FormInputs.numberOfPlaces:
      numberOfPlacesValidator(state);
      state[FormInputs.numberOfPlaces].input = payload as string;
      return {
        ...state,
      };
    case FormInputs.startTime:
      if (!payload) {
        return state;
      }

      state[FormInputs.startTime].input = payload as Date;
      startTimeValidator(state);

      return {
        ...state,
      };
    case FormInputs.endTime:
      if (!payload) {
        return state;
      }
      state[FormInputs.endTime].input = payload as Date;
      endTimeValidator(state);
      return {
        ...state,
      };
    case FormInputs.date:
      if (!payload) {
        return state;
      }
      dateValidator(state);
      state[FormInputs.date].input = payload as Date;
      return {
        ...state,
      };
    case FormInputs.registrationTime:
      state[FormInputs.registrationTime].input = payload as number;
      return {
        ...state,
      };
    case FormInputs.collectionTime:
      state[FormInputs.collectionTime].input = payload as number;
      return {
        ...state,
      };
    case FormInputs.location:
      locationValidator(state);
      state[FormInputs.location].input = payload as string;
      return {
        ...state,
      };
    case FormInputs.clear:
      return getInitWorkoutFormModel();
    default:
      return state;
  }
}
