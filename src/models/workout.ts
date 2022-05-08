import { Timestamp } from 'firebase/firestore'

export interface Workout {
  id: string
  title: string
  createdAt: Timestamp
  body: string
  participantCount: number
}