import * as admin from 'firebase-admin'
import { UserIdentifier } from 'firebase-admin/lib/auth/identifier'
import * as functions from 'firebase-functions'
export const makeCoaches = functions.https.onCall(
  ({ uids }, { auth }) =>
    auth?.token.admin &&
    admin
      .auth()
      .getUsers(uids.map((uid: UserIdentifier) => ({ uid: uid })))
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
