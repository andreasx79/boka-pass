import { ReactNode } from 'react'

import CoreProviders from '../core'
import WorkoutsProvider from './workouts'

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <CoreProviders>
      <WorkoutsProvider>
        {children}
      </WorkoutsProvider>
    </CoreProviders>
  )
}