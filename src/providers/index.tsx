import { ReactNode } from 'react'
import { BrowserRouter } from 'react-router-dom'

import AuthProvider from './auth'
import ThemeProvider from './theme'

export default function Providers({ children }: { children: ReactNode }) {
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