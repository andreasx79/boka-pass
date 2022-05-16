const functions = require('firebase-functions')
const admin = require('firebase-admin')
admin.initializeApp()

exports.createUser = functions.auth.user().onCreate(({ uid, email, displayName, phone, photoURL }) => {
  admin.firestore().collection('users').doc(uid).set({
    email: email ?? '',
    displayName: displayName ?? '',
    phone: phone ?? '',
    photoURL: photoURL ?? ''
  })

  admin.firestore().collection('users')
    .get()
    .then(snapshot => {
      const users = []

      snapshot.forEach(doc => {
        users.push({
          uid: doc.id,
          ...doc.data()
        })
      })

      return admin.firestore().collection('lists').doc('users')
        .set({ users }, { merge: true })
    }).catch(error => console.log(error))
})

exports.deleteUser = functions.auth.user().onDelete(({ uid }) => {
  admin.firestore().collection('users').doc(uid).delete()
  admin.firestore().collection('admins').doc(uid).delete()

  admin.firestore().collection('users')
    .get()
    .then(snapshot => {
      const users = []

      snapshot.forEach(doc => {
        users.push({
          uid: doc.id,
          ...doc.data()
        })
      })

      return admin.firestore().collection('lists').doc('users')
        .set({ users }, { merge: true })
    }).catch(error => console.log(error))
})

exports.makeAdmin = functions.https.onCall(({ email }, { auth }) => 
  auth.token.admin && admin.auth().getUserByEmail(email).then(({ uid }) => {
    admin.auth().setCustomUserClaims(uid, { admin: true })
    const docRef = admin.firestore().collection('users').doc(uid).get()

    return admin.firestore().collection('admins').doc(uid)
      .set(docRef.data())
  }).then(() => { message: `done: ${email} is made an admin` }
  ).catch(error => console.log(error)))

exports.removeAdmin = functions.https.onCall(({ email }, { auth }) => 
  auth.token.admin && admin.auth().getUserByEmail(email).then(({ uid }) => {
    admin.auth().setCustomUserClaims(uid, {})

    return admin.firestore().collection('admins').doc(uid)
    .delete()
  }).then(() => { message: `done: ${email} is removed as admin` }
  ).catch(error => console.log(error)))

exports.listenWorkout = functions.firestore
  .document('/workouts/{workoutId}/participants/{participantId}').onWrite(async (_, context) => {
    const docRef = admin.firestore().collection('workouts')
      .doc(context.params.workoutId)

    return docRef.collection('participants')
      .orderBy('createdAt', 'desc')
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
  })

/*
exports.listenUserUpdate = functions.firestore
  .document('/users/{userId}').onWrite(async (_, context) => {
    const docRef = admin.firestore().collection('workouts')
      .doc(context.params.userId)

    return docRef.get()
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
  })
*/