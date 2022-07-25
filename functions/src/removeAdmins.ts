import * as admin from 'firebase-admin'
import { UserIdentifier } from 'firebase-admin/lib/auth/identifier'
import * as functions from 'firebase-functions'
export const removeAdmins = functions.https.onCall(
  ({ uids }, { auth }) =>
    auth?.token.admin &&
    admin
      .auth()
      .getUsers(uids.map((uid: UserIdentifier) => ({ uid: uid })))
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
