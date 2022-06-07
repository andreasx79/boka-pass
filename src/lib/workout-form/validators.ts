import { compareAsc, isBefore, isValid, sub } from "date-fns";
import { FormInputs } from "../../reducers/workoutReducer";
import { WorkoutFormModel } from "./transformers";

export const titleValidator = (state: WorkoutFormModel) => {
  const titleInput = state[FormInputs.type];
  const title = titleInput.input as string;
  /* if (!title) {
    titleInput.error = true;
    titleInput.message = "Lägg till en rubrik på passet";
  } else if (!/^[a-öA-Ö 0-9]+$/.test(title)) {
    titleInput.error = true;
    titleInput.message = "Inga specialtecken";
  } else if (title.length > 50) {
    titleInput.error = true;
    titleInput.message = "Max 50 tecken";
  } else {
    titleInput.error = false;
    titleInput.message = "";
  } */
};

export const bodyValidator = (state: WorkoutFormModel) => {
  const bodyInput = state[FormInputs.body];
  const body = bodyInput.input as string;
  if (!body) {
    bodyInput.error = true;
    bodyInput.message = "Lägg till en beskrivning på passet";
  } else {
    bodyInput.error = false;
    bodyInput.message = "";
  }
};

export const numberOfPlacesValidator = (state: WorkoutFormModel) => {
  const nrPlacesInput = state[FormInputs.numberOfPlaces];
  const nrPlaces = nrPlacesInput.input as number;
  if (!nrPlaces) {
    nrPlacesInput.error = true;
    nrPlacesInput.message = "Minst 1 plats";
  } else if (nrPlaces < 1) {
    nrPlacesInput.error = true;
    nrPlacesInput.message = "Minst 1 plats";
  } else {
    nrPlacesInput.error = false;
    nrPlacesInput.message = "";
  }
};

export const dateValidator = (state: WorkoutFormModel) => {
  const dateInput = state[FormInputs.date];
  const date = dateInput.input as Date;
  if (!date) {
    dateInput.error = true;
    dateInput.message = "Välj ett datum";
  } else if (compareAsc(date, sub(new Date(), { days: 1 })) === -1) {
    dateInput.error = true;
    dateInput.message = "Datumet har redan varit";
  } else {
    dateInput.error = false;
    dateInput.message = "";
  }
};

export const endTimeValidator = (state: WorkoutFormModel) => {
  const endTimeInput = state[FormInputs.endTime];
  const endTime = endTimeInput.input as Date;
  if (endTime.toString() === "Invalid Date") {
    endTimeInput.error = true;
    endTimeInput.message = "Ogiltigt format";
  } else if (!endTime) {
    endTimeInput.error = true;
    endTimeInput.message = "Välj en sluttid";
  } else if (!isValid(endTime)) {
    endTimeInput.error = true;
    endTimeInput.message = "Ogiltigt format";
  } else if (isBefore(endTime, state[FormInputs.startTime].input as Date)) {
    endTimeInput.error = true;
    endTimeInput.message = "Sluttid innan starttid";
  } else {
    endTimeInput.error = false;
    endTimeInput.message = "";
  }
};

export const startTimeValidator = (state: WorkoutFormModel) => {
  const startTimeInput = state[FormInputs.startTime];
  const startTime = startTimeInput.input as Date;
  if (startTime.toString() === "Invalid Date") {
    startTimeInput.error = true;
    startTimeInput.message = "Ogiltigt format";
  } else if (!startTime) {
    startTimeInput.error = true;
    startTimeInput.message = "Välj en sluttid";
  } else if (!isValid(startTime)) {
    startTimeInput.error = true;
    startTimeInput.message = "Ogiltigt format";
  } else if (isBefore(state[FormInputs.endTime].input as Date, startTime)) {
    startTimeInput.error = true;
    startTimeInput.message = "Starttid efter sluttid";
  } else {
    startTimeInput.error = false;
    startTimeInput.message = "";
  }
};

export const locationValidator = (state: WorkoutFormModel) => {
  const locationInput = state[FormInputs.location];
  const location = locationInput.input as string;
  if (!/^[a-öA-Ö 0-9]+$/.test(location)) {
    locationInput.error = true;
    locationInput.message = "Inga specialtecken";
  } else if (location.length > 150) {
    locationInput.error = true;
    locationInput.message = "Max 150 tecken";
  } else {
    locationInput.error = false;
    locationInput.message = "";
  }
};

export const gearValidator = (state: WorkoutFormModel) => {
  const gearInput = state[FormInputs.gear];
  const gear = gearInput.input as string[];

  const specialChar = gear.find((g) => !/^[a-öA-Ö 0-9]+$/.test(g));
  if (specialChar) {
    gearInput.error = true;
    gearInput.message = "Specialtecken i " + specialChar;
  } else {
    gearInput.error = false;
    gearInput.message = "";
  }
};

export const validateAll = (state: WorkoutFormModel) => {
  const validators: ((state: WorkoutFormModel) => void)[] = [
    titleValidator,
    bodyValidator,
    numberOfPlacesValidator,
    dateValidator,
    locationValidator,
    startTimeValidator,
    endTimeValidator,
    gearValidator,
  ];
  validators.map((validator) => {
    validator(state);
  });
  const errors = Object.values(state).filter((input) => input.error);
  return errors;
};
