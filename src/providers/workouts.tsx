import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { Unsubscribe } from "firebase/auth";
import { collection, onSnapshot, query, Timestamp } from "firebase/firestore";

import { firestore } from "../core";
import { useAuth } from "../core/providers/auth";
import { FormatDate } from "../hooks/timestamp";
import { PublicUser } from "./users";

interface WorkoutsContext {
  loading: boolean;
  error: string | null;
  workoutsOnDate: WorkoutsOnDate[];
  workouts: Workout[];
  workoutDates: Date[];
}

export type Participant = {
  uid: string;
  displayName: string;
  email: string;
  phone: string;
};

export interface Workout {
  id: string;
  admin: {
    uid: string;
    displayName: string;
    email: string;
    phone: string;
    photoURL: string;
  };
  type:
    | "buildandburn"
    | "bodypump"
    | "circletraining"
    | "gym"
    | "opengym"
    | "running"
    | "spinning";
  body: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  date: Timestamp;
  startTime: Timestamp;
  endTime: Timestamp;
  location: string;
  credits: number;
  collectionTime: number;
  registrationTime: number;
  gear: string[];
  numberOfPlaces: number;
  participantsCount: number;
  participantsList: Participant[];
  coaches: PublicUser[];
  title: string;
}

interface WorkoutsOnDate {
  date: Date
  workouts: Workout[]
}

const Workouts = createContext({} as WorkoutsContext);

export default function WorkoutsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { user, admin } = useAuth();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [workoutDates, setWorkoutDates] = useState<Date[]>([]);
  const [workoutsOnDate, setWorkoutsOnDate] = useState<WorkoutsOnDate[]>([])

  const displayTimeSpan = new Date();
  displayTimeSpan.setHours(displayTimeSpan.getHours() - 12);

  const setWorkoutsOnDateArray = (arr: Workout[]) => {
    let wdArr: WorkoutsOnDate[] = []
    let dateArr = arr.map((w) => new Date(FormatDate(w.startTime.toDate())))

    dateArr = dateArr
      .map((date) => date.getTime())
      .filter((date, i, array) => array.indexOf(date) === i)
      .map((time) => new Date(time))

    dateArr.forEach((d) => wdArr.push({ date: d, workouts: [] }))
    wdArr.forEach((wd) => {
      arr.forEach((w) => {
        if (FormatDate(w.date.toDate()) === FormatDate(wd.date)) {
          wd.workouts.push(w)
        }
      })
      wd.workouts.sort((a, b) => (a.startTime > b.startTime ? 1 : -1))
    })

    wdArr.sort((a, b) => (a.date > b.date ? 1 : -1))
    return wdArr
  }

  useEffect(() => {
    let unsub: Unsubscribe;
    let q;
    setLoading(true);

    if (user) {
      if (admin) q = collection(firestore, "/workouts");
      else q = query(collection(firestore, "/workouts"));

      setWorkouts([]);
      setWorkoutsOnDate([]);

      unsub = onSnapshot(
        q,
        (snapshot) => {

          const arr: Workout[] = [];
          snapshot.forEach((doc) => {
            arr.push({
              id: doc.id,
              ...doc.data(),
            } as Workout);
          });

          const dates = arr
            .filter(
              (item, index, array) =>
                index ===
                array.findIndex(
                  (w) =>
                    FormatDate(item.date.toDate()) ===
                      FormatDate(w.date.toDate()) &&
                    w.date.toDate() > displayTimeSpan
                )
            )
            .sort((a, b) => (a.date > b.date ? 1 : -1))
            .map((i) => i.date.toDate());
          setWorkouts(arr);
          setLoading(false);
          setWorkoutDates(dates);
          setWorkoutsOnDate(setWorkoutsOnDateArray(arr))

        },
        (error) => {
          console.log(error.message);
          setLoading(false);
          setError(error.message);
        }
      );
    }

    return () => {
      unsub && unsub();
      setWorkouts([]);
      setWorkoutsOnDate([])
    };
    // eslint-disable-next-line
  }, [user, admin]);

  return (
    <Workouts.Provider
      value={{
        loading,
        error,
        workoutsOnDate,
        workouts,
        workoutDates,
      }}>
      {children}
    </Workouts.Provider>
  );
}

export const useWorkouts = () => useContext(Workouts);
