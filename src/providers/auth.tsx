import { 
  createContext,
  ReactNode, 
  useContext,
  useEffect,
  useState
} from 'react'
import { 
  onAuthStateChanged,
  Unsubscribe
} from 'firebase/auth'
import { doc, onSnapshot } from 'firebase/firestore'

import { auth, firestore } from '../firebase'

interface AuthContext {
  loading: boolean
  error: string | null
  user: User | null
  admin: boolean
}

interface User {
  uid: string
  displayName: string
  email: string
  phone: string
  photoURL: string
  theme: 'light' | 'dark'
}

const Auth = createContext({} as AuthContext)

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [admin, setAdmin] = useState(false)
  const [time, setTime] = useState(0)

  useEffect(() => {
    let unsub: Unsubscribe
    onAuthStateChanged(auth,
      async user => {
        if (user) {
          const { claims: { admin: isAdmin }} = await user.getIdTokenResult()
          if (isAdmin) setAdmin(!!isAdmin)
          unsub = onSnapshot(doc(firestore, '/users', user.uid),
            snapshot => {
              setUser({
                uid: snapshot.id,
                ...snapshot.data()
              } as User)
              setLoading(false)
            },
            error => {
              setTimeout(() => time < 3 && setTime(time + 1), 3000)
            }
          )
        } else {
          setUser(null)
          setAdmin(false)
          setLoading(false)
        }
      },
      error => {
        console.log('asdf')
        setError(error.message)
        //setLoading(false)
      }
    )

    return () => {
      unsub && unsub()
      setUser(null)
      setAdmin(false)
    }
  // eslint-disable-next-line
  }, [time])

  return <Auth.Provider value={{
    loading,
    error,
    user,
    admin
  }}>
    {children}
  </Auth.Provider>
}

export const useAuth = () => useContext(Auth)