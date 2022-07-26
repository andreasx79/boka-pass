import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { UserIdentifier } from 'firebase-admin/lib/auth/identifier'

export const makeAdmins = functions.https.onCall(
  ({ uids }, { auth }) =>
    auth?.token.admin &&
    admin
      .auth()
      .getUsers(uids.map((uid: UserIdentifier) => ({ uid: uid })))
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
