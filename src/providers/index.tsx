import { ReactNode } from 'react'

import Core from '../core'
import WorkoutsProvider from './workouts'

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <WorkoutsProvider>
      {children}
    </WorkoutsProvider>
  )
}