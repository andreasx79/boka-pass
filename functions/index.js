const functions = require('firebase-functions')
const admin = require('firebase-admin')
admin.initializeApp()

exports.createUser = functions.auth.user().onCreate(({ uid, email, displayName, phoneNumber, photoURL }) => {
  admin.database().ref('users/' + uid).set({
    email: email ?? '',
    displayName: displayName ?? '',
    phoneNumber: phoneNumber ?? '',
    photoURL: photoURL ?? ''
  }).catch(e => console.log(e))
})

exports.deleteUser = functions.auth.user().onDelete(({ uid }) => {
  admin.firestore().collection('users').doc(uid).delete()
  admin.firestore().collection('admins').doc(uid).delete()
  admin.database().ref('users/' + uid).remove()
})

exports.makeAdmin = functions.https.onCall(({ email }, { auth }) => 
  auth.token.admin && admin.auth().getUserByEmail(email).then(({ uid }) => {
    admin.auth().setCustomUserClaims(uid, { admin: true })
    const userData = admin.database().ref('users').doc(uid).get()
    return admin.database().ref('admins/' + uid).set(userData)
  }).then(() => { message: `done: ${email} is made an admin` }
  ).catch(error => console.log(error)))

exports.removeAdmin = functions.https.onCall(({ email }, { auth }) => 
  auth.token.admin && admin.auth().getUserByEmail(email).then(({ uid }) => {
    admin.auth().setCustomUserClaims(uid, {})
    return admin.database().ref('admins/' + uid).remove()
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

/*exports.listenUserUpdate = functions.firestore
  .document('/users/{userId}').onWrite(async (_, context) => {
    const docRef = admin.firestore().collection('workouts')
      .doc()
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
  })*/