import { ReactNode } from 'react'
import { BrowserRouter } from 'react-router-dom'

import AuthProvider from './auth'
import ThemeProvider from './theme'
import WorkoutsProvider from './workouts'

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <ThemeProvider>
        <WorkoutsProvider>
          <BrowserRouter>
            {children}
          </BrowserRouter>
        </WorkoutsProvider>
      </ThemeProvider>
    </AuthProvider>
  )
}