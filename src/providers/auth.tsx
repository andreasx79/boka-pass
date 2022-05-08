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
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    let unsub: Unsubscribe
    onAuthStateChanged(auth,
      user => {
        if (user) {
          unsub = onSnapshot(doc(firestore, '/users', user.uid),
            snapshot => {
              setUser({
                uid: snapshot.id,
                ...snapshot.data()
              } as User)
              setLoading(false)
            }
          )
        } else {
          setUser(null)
          setLoading(false)
        }
      },
      error => {
        setError(error.message)
        setLoading(false)
      }
    )
    return () => unsub && unsub()
  // eslint-disable-next-line
  }, [])

  return <Auth.Provider value={{
    loading,
    error,
    user,
  }}>
    {children}
  </Auth.Provider>
}

export const useAuth = () => useContext(Auth)