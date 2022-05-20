import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { Unsubscribe } from "firebase/auth";
import {
  collection,
  onSnapshot,
  query,
  Timestamp,
  where,
} from "firebase/firestore";

import { firestore } from "../core";
import { useAuth } from "../core/providers/auth";

interface WorkoutsContext {
  loading: boolean;
  error: string | null;
  workouts: Workout[];
  workoutDates: string[];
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
  body: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  date: Timestamp;
  startTime: Timestamp;
  endTime: Timestamp;
  location: string;
  collectionTime: number;
  registrationTime: number;
  gear: string[];
  numberOfPlaces: number;
  participantsCount: number;
  participantsList: Participant[];
  invites: string[];
  title: string;
}

const Workouts = createContext({} as WorkoutsContext);

function formatDate(tsDate: Date) {
  const y = tsDate.getFullYear()
  const m = tsDate.getMonth() < 10 
      ? `0${tsDate.getMonth() + 1}` 
      : tsDate.getMonth() + 1
    const d = tsDate.getDate() < 10
      ? `0${tsDate.getDate()}`
      : tsDate.getDate()

      return `${y}-${m}-${d}`
}

export default function WorkoutsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { user, admin } = useAuth();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [workoutDates, setWorkoutDates] = useState<string[]>([])

  useEffect(() => {
    let unsub: Unsubscribe;
    let q;
    setLoading(true);

    if (user) {
      if (admin) q = collection(firestore, "/workouts");
      else
        q = query(
          collection(firestore, "/workouts"),
          //where("invites", "array-contains", user!.email)
        );

      setWorkouts([]);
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
          .filter((item, index , array) => index === array.findIndex(w => formatDate(item.date.toDate()) === formatDate(w.date.toDate())))
          .sort((a, b) => a.date > b.date ? 1 : -1)
          .map(i => formatDate(i.date.toDate()))
          setWorkouts(arr);
          setLoading(false);
          setWorkoutDates(dates)
        },
        (error) => {
          setLoading(false);
          setError(error.message);
        }
      );
    }

    return () => {
      unsub && unsub();
      setWorkouts([]);
    };
    // eslint-disable-next-line
  }, [user, admin]);

  return (
    <Workouts.Provider
      value={{
        loading,
        error,
        workouts,
        workoutDates,
      }}>
      {children}
    </Workouts.Provider>
  );
}

export const useWorkouts = () => useContext(Workouts);
