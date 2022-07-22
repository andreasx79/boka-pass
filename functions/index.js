// const functions = require('firebase-functions')
// const admin = require('firebase-admin')
import functions from 'firebase-functions'
import admin from 'firebase-admin'
admin.initializeApp()

export const createUser = functions.auth
  .user()
  .onCreate(({ uid, email, displayName, phoneNumber, photoURL }) => {
    const profile = Object.fromEntries(
      Object.entries({ displayName }).filter(([key, value]) => value !== null)
    )

    admin
      .firestore()
      .collection('users')
      .doc(uid)
      .set(
        {
          email: email ?? '',
          phoneNumber: phoneNumber ?? '',
          photoURL: photoURL ?? '',
          credits: 0,
          ...profile,
        },
        { merge: true }
      )
      .catch((e) => console.log(e))
  })

export const deleteUser = functions.auth.user().onDelete(({ uid }) => {
  admin.firestore().collection('users').doc(uid).delete()
  admin.firestore().collection('admins').doc(uid).delete()
  admin
    .database()
    .ref('users/' + uid)
    .remove()
})

export const makeAdmins = functions.https.onCall(
  ({ uids }, { auth }) =>
    auth.token.admin &&
    admin
      .auth()
      .getUsers(uids.map((uid) => ({ uid: uid })))
      .then(({ users }) => {
        users.forEach((user) => {
          admin.auth().setCustomUserClaims(user.uid, { admin: true })
          const docRef = admin.firestore().collection('/users').doc(user.uid)
          docRef.update({ isAdmin: true }).then(() => {
            console.log({ message: `done: ${user.uid} is made an admin` })
          })
        })
      })
      .catch((error) => console.log(error))
)

export const removeAdmins = functions.https.onCall(
  ({ uids }, { auth }) =>
    auth.token.admin &&
    admin
      .auth()
      .getUsers(uids.map((uid) => ({ uid: uid })))
      .then(({ users }) => {
        users.forEach((user) => {
          admin.auth().setCustomUserClaims(user.uid, { admin: false })
          const docRef = admin.firestore().collection('/users').doc(user.uid)
          docRef.update({ isAdmin: false }).then(() => {
            console.log({ message: `done: ${user.uid} is removed as admin` })
          })
        })
      })
      .catch((error) => console.log(error))
)

export const makeCoaches = functions.https.onCall(
  ({ uids }, { auth }) =>
    auth.token.admin &&
    admin
      .auth()
      .getUsers(uids.map((uid) => ({ uid: uid })))
      .then(({ users }) => {
        users.forEach((user) => {
          admin.auth().setCustomUserClaims(user.uid, { coach: true })
          const docRef = admin.firestore().collection('/users').doc(user.uid)
          docRef.update({ isCoach: true }).then(() => {
            console.log({ message: `done: ${user.uid} is made a coach` })
          })
        })
      })
      .catch((error) => console.log(error))
)

export const removeCoaches = functions.https.onCall(
  ({ uids }, { auth }) =>
    auth.token.admin &&
    admin
      .auth()
      .getUsers(uids.map((uid) => ({ uid: uid })))
      .then(({ users }) => {
        users.forEach((user) => {
          admin.auth().setCustomUserClaims(user.uid, { coach: false })
          const docRef = admin.firestore().collection('/users').doc(user.uid)
          docRef.update({ isCoach: false }).then(() => {
            console.log({ message: `done: ${user.uid} is removed as coach` })
          })
        })
      })
      .catch((error) => console.log(error))
)

export const listenWorkout = functions.firestore
  .document('/workouts/{workoutId}/participants/{participantId}')
  .onWrite(async (_, context) => {
    const docRef = admin
      .firestore()
      .collection('workouts')
      .doc(context.params.workoutId)

    return docRef
      .collection('participants')
      .orderBy('createdAt', 'desc')
      .get()
      .then((snapshot) => {
        const participantsCount = snapshot.size
        const participantsList = []

        snapshot.forEach((doc) => {
          participantsList.push({
            uid: doc.id,
            displayName: doc.data().displayName ?? '',
            email: doc.data().email,
            phone: doc.data().phone ?? '',
            photoURL: doc.data().photoURL ?? '',
          })
        })

        const data = { participantsCount, participantsList }
        return docRef.set(data, { merge: true })
      })
      .catch((error) => console.log(error))
  })

/*export const listenUserUpdate = functions.firestore
  .document('/users/{userId}').onWrite(async (_, context) => 
    admin.firestore().collection('workouts')
      .get()
      .then(snapshot => {
        const participantsCount = snapshot.size
        const participantsList = []

        snapshot.forEach(doc => {
          participantsList.push({
            uid: doc.id,
            displayName: doc.data().displayName ?? '',
            email: doc.data().email,
            phone: doc.data().phone ?? '',
            photoURL: doc.data().photoURL ?? ''
          })
        })

        const data = { participantsCount, participantsList }
        return docRef.set(data, { merge: true })
      }).catch(error => console.log(error))
  )*/
