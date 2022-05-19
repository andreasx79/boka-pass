import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  AuthError, 
  createUserWithEmailAndPassword, 
  GoogleAuthProvider, 
  sendPasswordResetEmail, 
  signInWithEmailAndPassword, 
  signInWithRedirect,
  signOut as signOutFirebase
} from 'firebase/auth'

import { auth } from '..'
import { useAuth } from '../providers/auth'

interface ErrorTypes {
  email?: string
  password?: string
  other?: string
}

function authError(errorCode: string) {
  switch (errorCode) {
    case 'auth/invalid-email':
      return { email: 'Du har inte skrivit en giltig e-post' }

    case 'auth/user-not-found':
      return { email: 'E-post kunde inte hittas' }

    case 'auth/missing-email':
      return { email: 'Du måste fylla i e-post' }

    default:
      return { other: 'Någonting gick fel, försök igen' }
  
  }
}

export function useSignInEmail(): [
  (email: string, password: string) => void, 
  boolean, 
  ErrorTypes | null,
  () => void
] {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<ErrorTypes | null>(null)

  const clearError = () => setError(null)

  const signInEmail = async (email: string, password: string) => {
    setLoading(true)

    try {
      await signInWithEmailAndPassword(auth, email, password)
      setLoading(false)
    } catch (e) {
      const error = e as AuthError
      setError(authError(error.code))
      setLoading(false)
    }
  }

  return [signInEmail, loading, error, clearError]
}

export function useResetPassword(): [
  (email: string) => void,
  boolean,
  ErrorTypes | null,
  () => void
] {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<ErrorTypes | null>(null)

  const clearError = () => setError(null)

  const sendResetEmail = async (email: string) => {
    setLoading(true)

    try {
      await sendPasswordResetEmail(auth, email)
      setLoading(false)
    } catch (e) {
      const error = e as AuthError
      setError(authError(error.code))
      setLoading(false)
    }
  }

  return [sendResetEmail, loading, error, clearError]
}

export function useRegisterEmail(): [
  (email: string, password: string) => void, 
  boolean, 
  ErrorTypes | null,
  () => void
] {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<ErrorTypes | null>(null)

  const clearError = () => setError(null)

  const registerEmail = async (email: string, password: string) => {
    setLoading(true)

    try {
      await createUserWithEmailAndPassword(auth, email, password)
      setLoading(false)
    } catch (e) {
      const err = e as AuthError
  
      switch (err.code) {
        case 'auth/invalid-email':
          setError({ email: 'Du har inte skrivit en giltig e-post' })
          break
  
        case 'auth/user-not-found':
          setError({ email: 'E-post kunde inte hittas' })
          break
  
        default:
          setError({ email: 'Någonting gick fel, försök igen' })
      
      }
      
      setLoading(false)
    }
  }

  return [registerEmail, loading, error, clearError]
}

export function useSignInGoogle(): [() => void, boolean] {
  const [loading, setLoading] = useState(false)

  const signInGoogle = async () => {
    setLoading(true)

    try {
      const provider = new GoogleAuthProvider()
      provider.addScope('profile')
      provider.addScope('email')
      await signInWithRedirect(auth, provider)
      setLoading(false)
    } catch (_) {
      setLoading(false)
    }
  }

  return [signInGoogle, loading]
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