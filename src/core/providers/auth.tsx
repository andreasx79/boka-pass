import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from 'react'
import { onAuthStateChanged, Unsubscribe } from 'firebase/auth'
import { doc, onSnapshot, setDoc } from 'firebase/firestore'

import { auth, firestore } from '..'
import Loading from '../views/loading'

interface AuthContext {
  user: User | null
  admin: boolean
  coach: boolean
  setUser: Dispatch<SetStateAction<User | null>>
  setAdmin: Dispatch<SetStateAction<boolean>>
}

export interface User {
  uid: string
  displayName: string
  email: string
  phoneNumber: string
  photoURL: string
  theme: 'light' | 'dark'
}

const Auth = createContext({} as AuthContext)

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<User | null>(null)
  const [admin, setAdmin] = useState(false)
  const [coach, setCoach] = useState(false)

  useEffect(() => {
    let unsub: Unsubscribe
    let userData: User | null = null

    onAuthStateChanged(auth, async (u) => {
      if (u) {
        const {
          claims: { admin: isAdmin, coach: isCoach },
        } = await u.getIdTokenResult()
        if (isAdmin) setAdmin(!!isAdmin)
        if (isCoach) setCoach(!!isCoach)

        unsub = onSnapshot(
          doc(firestore, '/users', u.uid),
          async (snapshot) => {
            if (snapshot.exists())
              userData = {
                uid: snapshot.id,
                ...snapshot.data(),
              } as User

            setUser(userData)
            setLoading(false)
          },
          async (_) => {
            userData = {
              uid: u.uid,
              displayName: u.displayName ?? u.email!,
              email: u.email!,
              phoneNumber: u.phoneNumber ?? '',
              photoURL: u.photoURL ?? '',
              theme: 'light',
            }

            await setDoc(doc(firestore, '/users', u.uid), {
              displayName: u.displayName ?? u.email!,
              email: u.email!,
              phoneNumber: u.phoneNumber ?? '',
              photoURL: u.photoURL ?? '',
              theme: 'light',
            })

            setUser(userData)
            setLoading(false)
          }
        )
      } else setLoading(false)
    })

    return () => {
      unsub && unsub()
      setUser(null)
      setAdmin(false)
    }
    // eslint-disable-next-line
  }, [])

  return (
    <Auth.Provider
      value={{
        user,
        admin,
        coach,
        setUser,
        setAdmin,
      }}>
      {!loading ? children : <Loading />}
    </Auth.Provider>
  )
}

export const useAuth = () => useContext(Auth)
