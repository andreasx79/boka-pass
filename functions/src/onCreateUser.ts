import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

export const onCreateUser = functions.auth
  .user()
  .onCreate(({ uid, email, displayName, phoneNumber, photoURL }, context) => {
    const profile = Object.fromEntries(
      Object.entries({ displayName }).filter(([key, value]) => value !== null)
    )
    admin
      .firestore()
      .collection('users')
      .doc(uid)
      .set(
        {
          uid,
          email: email ?? '',
          phoneNumber: phoneNumber ?? '',
          photoURL: photoURL ?? '',
          credits: 0,
          admin: false,
          coach: false,
          ...profile,
        },
        { merge: true }
      )
      .catch((e: any) => console.log(e))
  })
