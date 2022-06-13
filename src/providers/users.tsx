import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { Unsubscribe } from "firebase/auth";
import { collection, onSnapshot } from "firebase/firestore";

import { firestore } from "../core";

interface UsersContext {
  loading: boolean;
  error: string | null;
  users: PublicUser[];
}

export interface PublicUser {
  uid: string;
  displayName: string;
  email: string;
  phoneNumber: string;
  isAdmin: boolean;
  isCoach: boolean;
  photoURL: string;
}

const Users = createContext({} as UsersContext);

export default function UsersProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [users, setUsers] = useState<PublicUser[]>([]);

  useEffect(() => {
    let unsub: Unsubscribe;
    let q;
    setLoading(true);

    q = collection(firestore, "/users");

    setUsers([]);

    unsub = onSnapshot(
      q,
      (snapshot) => {
        const users: PublicUser[] = [];
        snapshot.forEach((docs) => {
          users.push({
            uid: docs.id,
            ...docs.data(),
          } as PublicUser);
        });

        setUsers(users);
        setLoading(false);
      },
      
      (error) => {
        setLoading(false);
        console.log(error.message);
        setError(error.message);
      }
    );

    return () => {
      unsub && unsub();
      setUsers([]);
    };
  }, []);

  return (
    <Users.Provider
      value={{
        loading,
        error,
        users,
      }}
    >
      {children}
    </Users.Provider>
  );
}

export const useUsers = () => useContext(Users);
