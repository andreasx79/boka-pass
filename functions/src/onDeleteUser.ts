import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

export const deleteUser = functions.auth.user().onDelete(({ uid }) => {
  admin.firestore().collection('users').doc(uid).delete()
  admin.firestore().collection('admins').doc(uid).delete()
  admin
    .database()
    .ref('users/' + uid)
    .remove()
})
