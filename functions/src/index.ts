import * as admin from 'firebase-admin'
admin.initializeApp()

export * from './onCreateUser'
export * from './onDeleteUser'
export * from './makeAdmins'
export * from './removeAdmins'
export * from './makeCoaches'
export * from './removeCoaches'
export * from './listenWorkouts'
