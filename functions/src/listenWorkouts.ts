import * as admin from 'firebase-admin'
import * as functions from 'firebase-functions'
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
        const participantsList: any = []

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
