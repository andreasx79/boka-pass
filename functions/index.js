const functions = require('firebase-functions')
const admin = require('firebase-admin')
admin.initializeApp()

exports.createUser = functions.auth.user().onCreate(({ uid, email, displayName, phone, photoURL }) => 
  admin.firestore().collection('users').doc(uid).set({
    email: email ?? '',
    displayName: displayName ?? '',
    phone: phone ?? '',
    photoURL: photoURL ?? ''
  }))

exports.deleteUser = functions.auth.user().onDelete(({ uid }) => 
  admin.firestore().collection('users').doc(uid).delete())

exports.makeAdmin = functions.https.onCall(({ email }, { auth }) => 
  auth.token.admin && admin.auth().getUserByEmail(email).then(({ uid }) => 
    admin.auth().setCustomUserClaims(uid, { admin: true })
  ).then(() => { message: `done: ${email} is made an admin` }
  ).catch(error => console.log(error)))

exports.removeAdmin = functions.https.onCall(({ email }, { auth }) => 
  auth.token.admin && admin.auth().getUserByEmail(email).then(({ uid }) => 
    admin.auth().setCustomUserClaims(uid, {})
  ).then(() => { message: `done: ${email} is removed as admin` }
  ).catch(error => console.log(error)))

exports.listenWorkout = functions.firestore
  .document('/workouts/{workoutId}/participants/{participantId}').onWrite(async (change, context) => {
    const workoutId = context.params.workoutId
    const docRef = admin.firestore().collection('workouts').doc(workoutId)
    return docRef.collection('participants')
      .orderBy('createdAt', 'desc')
      .get()
      .then(snapshot => {
        const participantsCount = snapshot.size
        const recentParticipants = []
        snapshot.forEach(doc => {
          recentParticipants.push(doc.data())
        })
        recentParticipants.slice(5)
        const data = { participantsCount, recentParticipants }
        return docRef.set(data, { merge: true })
      })
      .catch(error => console.log(error))
  })