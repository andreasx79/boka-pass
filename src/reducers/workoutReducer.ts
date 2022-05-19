import { Timestamp } from "firebase/firestore";
import { WorkoutFormModel } from "../hooks/workoutForm";
import { Workout } from "../providers/workouts";

export enum FormInputs {
  title = "TITLE",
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

export default function workoutFormReducer(
  state: WorkoutFormModel,
  action: Action
): WorkoutFormModel {
  const { type, payload } = action;
  switch (type) {
    case FormInputs.title:
      state[FormInputs.title].input = payload as string;
      return {
        ...state,
      };
    case FormInputs.body:
      state[FormInputs.body].input = payload as string;
      return {
        ...state,
      };
    case FormInputs.gear:
      state[FormInputs.gear].input = payload as string[];
      return {
        ...state,
      };
    case FormInputs.invites:
      state[FormInputs.invites].input = payload as string[];
      return {
        ...state,
      };
    case FormInputs.numberOfPlaces:
      state[FormInputs.numberOfPlaces].input = payload as string;
      return {
        ...state,
      };
    case FormInputs.startTime:
      if (!payload) {
        return state;
      }
      state[FormInputs.startTime].input = payload as Date;
      return {
        ...state,
      };
    case FormInputs.endTime:
      if (!payload) {
        return state;
      }
      state[FormInputs.endTime].input = payload as Date;
      return {
        ...state,
      };
    case FormInputs.date:
      if (!payload) {
        return state;
      }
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
      state[FormInputs.location].input = payload as string;
      return {
        ...state,
      };
    case FormInputs.clear:
      return state;
    default:
      return state;
  }
}

export const validators = () => {};
