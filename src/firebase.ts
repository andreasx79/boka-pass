import { initializeApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getFunctions } from 'firebase/functions'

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
export const firestore = getFirestore(app)
export const functions = getFunctions(app)