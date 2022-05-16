import { ReactNode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getAnalytics } from 'firebase/analytics'
import { getFunctions } from 'firebase/functions'
import { getFirestore } from 'firebase/firestore'
import { getDatabase} from 'firebase/database'

import AuthProvider from './providers/auth'
import ThemeProvider from './providers/theme'

const firebaseConfig = {
  apiKey: 'AIzaSyAr4wXckaX8vz-yS38GW8GsIIsmdEex_sg',
  authDomain: 'boka-pass.firebaseapp.com',
  projectId: 'boka-pass',
  storageBucket: 'boka-pass.appspot.com',
  messagingSenderId: '708048380535',
  appId: '1:708048380535:web:86f9f6a3f545e3e0e2dc72',
  measurementId: 'G-N06X2HBDY7'
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const analytics = getAnalytics(app)
export const functions = getFunctions(app)
export const firestore = getFirestore(app)
export const database = getDatabase(app)

interface CoreProvidersProps {
  children: ReactNode
}

export default function CoreProviders({
  children 
}: CoreProvidersProps) {
  return (
    <AuthProvider>
      <ThemeProvider>
        <BrowserRouter>
          {children}
        </BrowserRouter>
      </ThemeProvider>
    </AuthProvider>
  )
}