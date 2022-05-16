import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  AuthError, 
  GoogleAuthProvider, 
  signInWithEmailAndPassword, 
  signInWithRedirect,
  signOut as signOutFirebase
} from 'firebase/auth'

import { auth } from '..'
import { useAuth } from '../providers/auth'

export async function useSignInWithEmailAndPassword(email: string, password: string) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<{ 
    email?: string
    password?: string
  } | null>(null)

  try {
    await signInWithEmailAndPassword(auth, email, password)
    setLoading(false)
  } catch (e) {
    const err = e as AuthError

    switch (err.code) {
      case 'auth/invalid-email':
        setError({  email: 'Du har inte skrivit en giltig e-post' })
        break

      case 'auth/user-not-found':
        setError({ email: 'E-post kunde inte hittas' })
        break

      default:
        setError({ email: 'Någonting gick fel, försök igen' })
    
    }
    
    setLoading(false)
  }

  return [loading, error]
}

export async function useSignInWithGoogle() {
  const [loading, setLoading] = useState(true)

  try {
    const provider = new GoogleAuthProvider()
    provider.addScope('profile')
    provider.addScope('email')
    await signInWithRedirect(auth, provider)
    setLoading(false)
  } catch (_) {
    setLoading(false)
  }

  return [loading]
}

export function useSignOut(redirect?: string): [() => void, boolean, string] {
  const { setUser, setAdmin } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const clearAuthState = () => {
    setUser(null)
    setAdmin(false)
    setLoading(false)
  }

  const signOut = () => {
    setLoading(true)

    signOutFirebase(auth).then(
      () => {
        navigate(redirect ? redirect : '/login')
        clearAuthState()
      }
    ).catch(error => {
      setError(error.message)
      clearAuthState()
    })
  }

  return [signOut, loading, error]
}