/**
 * @jest-environment node
 */

import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  RulesTestContext,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing'
import {
  addDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  setLogLevel,
} from 'firebase/firestore'
import { readFileSync, createWriteStream } from 'fs'
import http from 'http'
import { deleteDoc } from 'firebase/firestore'
import { collection } from 'firebase/firestore'

let testEnv: RulesTestEnvironment
let unauthedFirestore: any
let authedFirestore: any
let coachFirestore: any
let adminFirestore: any
beforeAll(async () => {
  // Silence expected rules rejections from Firestore SDK. Unexpected rejections
  // will still bubble up and will be thrown as an error (failing the tests).
  setLogLevel('error')
  testEnv = await initializeTestEnvironment({
    firestore: {
      rules: readFileSync('firestore.rules', 'utf8'),
      host: 'localhost',
      port: 8080,
    },
    projectId: 'test-project',
  })
  authedFirestore = testEnv.authenticatedContext('userId').firestore()
  coachFirestore = testEnv
    .authenticatedContext('coachId', { coach: true })
    .firestore()
  adminFirestore = testEnv
    .authenticatedContext('adminId', { admin: true })
    .firestore()
  unauthedFirestore = testEnv.unauthenticatedContext().firestore()
})

afterAll(async () => {
  // Delete all the FirebaseApp instances created during testing.
  // Note: this does not affect or clear any data.
  await testEnv.cleanup()
  // Write the coverage report to a file
  const coverageFile = 'firestore-coverage.html'
  const fstream = createWriteStream(coverageFile)
  await new Promise((resolve, reject) => {
    const host = testEnv.emulators.firestore?.host
    const port = testEnv.emulators.firestore?.port
    const quotedHost = host!.includes(':') ? `[${host}]` : host
    http.get(
      `http://${quotedHost}:${port}/emulator/v1/projects/${testEnv.projectId}:ruleCoverage.html`,
      (res) => {
        res.pipe(fstream, { end: true })
        res.on('end', resolve)
        res.on('error', reject)
      }
    )
  })
  console.log(`View firestore rule coverage information at ${coverageFile}\n`)
})

beforeEach(async () => {
  await testEnv.clearFirestore()
})

describe('User collection', () => {
  const userId = 'userId'
  const userRef = `users/${userId}`
  const otherUserId = 'otherUserId'
  const otherUserRef = `users/${otherUserId}`

  const insertOtherUser = async (
    id = otherUserId,
    object = { email: 'otherUser@user.se' }
  ) => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), `users/${id}`), {
        email: 'otherUser@user.se',
      })
    })
  }

  beforeEach(async () => {
    //Setup user in firestore user collection
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), userRef), {
        email: 'user@user.se',
      })
    })
  })
  it('Authorized user should be able to get user ', async function () {
    await assertSucceeds(getDoc(doc(authedFirestore, userRef)))
  })
  it('Unauthorized user should not be able to get user ', async function () {
    await assertFails(getDoc(doc(unauthedFirestore, userRef)))
  })

  it('Unauthorized user should not be able to update user ', async function () {
    await assertFails(
      setDoc(
        doc(unauthedFirestore, otherUserRef),
        {
          email: 'hej@live.se',
        },
        { merge: true }
      )
    )
  })

  it('Authorized user should not be able to update other user ', async function () {
    // Use the Firestore instance associated with this context
    await insertOtherUser()

    await assertFails(
      setDoc(
        doc(authedFirestore, otherUserRef),
        {
          email: 'hej@live.se',
        },
        { merge: true }
      )
    )
  })

  it('Authorized user should be able to update self ', async function () {
    await assertSucceeds(
      setDoc(
        doc(authedFirestore, otherUserRef),
        {
          email: 'hej@live.se',
        },
        { merge: true }
      )
    )
  })

  it('Coach user should not be able to update other user', async function () {
    await insertOtherUser()

    await assertFails(
      setDoc(
        doc(coachFirestore, otherUserRef),
        {
          email: 'hej@live.se',
        },
        { merge: true }
      )
    )
  })

  it('Admin user should be able to update other user ', async function () {
    await insertOtherUser()
    await assertSucceeds(
      setDoc(
        doc(adminFirestore, otherUserRef),
        {
          email: 'hej@live.se',
        },
        { merge: true }
      )
    )
  })

  it('unauthorized user should not be able to delete user ', async function () {
    await assertFails(deleteDoc(doc(unauthedFirestore, userRef)))
  })

  it('Authorized user should not be able to delete other user ', async function () {
    await insertOtherUser()
    await assertFails(deleteDoc(doc(authedFirestore, otherUserRef)))
  })

  it('Authorized user should be able to delete self ', async function () {
    await assertSucceeds(deleteDoc(doc(authedFirestore, userRef)))
  })

  it('Coach user should not be able to delete other user ', async function () {
    await insertOtherUser()
    await assertFails(deleteDoc(doc(coachFirestore, otherUserRef)))
  })

  it('Admin user should be able to delete other user ', async function () {
    await insertOtherUser()
    await assertSucceeds(deleteDoc(doc(adminFirestore, otherUserRef)))
  })
})

describe('Workouts collection', () => {
  const workoutId = 'workoutId'
  const workoutRef = `workouts/${workoutId}`
  const userId = 'userId'
  const otherUserId = 'otherUserId'

  const addParticipant = async (wid = workoutId, uid = userId) => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const firestore = context.firestore()

      await setDoc(doc(firestore, `${workoutRef}/participants/${uid}`), {
        userId: uid,
      })
    })
  }

  beforeEach(async () => {
    //Setup workout in firestore workout collection
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const firestore = context.firestore()
      await setDoc(doc(firestore, workoutRef), {
        type: 'opengym',
      })
    })
  })

  it('Unauthorized user should not be able to get workouts ', async function () {
    await assertFails(getDoc(doc(unauthedFirestore, workoutRef)))
  })
  it('Authorized user should be able to get workouts ', async function () {
    await assertSucceeds(getDoc(doc(authedFirestore, workoutRef)))
  })
  it('Unauthorized user should not be able to create workouts ', async function () {
    await assertFails(
      setDoc(doc(unauthedFirestore, 'workouts/workoutId2'), {
        type: 'opengym',
      })
    )
  })
  it('Authorized user should not be able to create workouts ', async function () {
    await assertFails(
      setDoc(doc(authedFirestore, 'workouts/workoutId2'), {
        type: 'opengym',
      })
    )
  })
  it('Coach user should be able to create workouts ', async function () {
    await assertSucceeds(
      setDoc(doc(coachFirestore, 'workouts/workoutId2'), {
        type: 'opengym',
      })
    )
  })
  it('Admin user should be able to create workouts ', async function () {
    await assertSucceeds(
      setDoc(doc(adminFirestore, 'workouts/workoutId2'), {
        type: 'opengym',
      })
    )
  })

  it('Unauthorized user should not be able to update workouts ', async function () {
    await assertFails(
      setDoc(
        doc(unauthedFirestore, workoutRef),
        {
          type: 'opengym',
        },
        { merge: true }
      )
    )
  })
  it('Authorized user should not be able to update workouts ', async function () {
    await assertFails(
      setDoc(
        doc(authedFirestore, workoutRef),
        {
          type: 'circletraining',
        },
        { merge: true }
      )
    )
  })
  it('Coach user should be able to update workouts ', async function () {
    await assertSucceeds(
      setDoc(
        doc(coachFirestore, workoutRef),
        {
          type: 'circletraining',
        },
        { merge: true }
      )
    )
  })
  it('Admin user should be able to update workouts ', async function () {
    await assertSucceeds(
      setDoc(
        doc(adminFirestore, workoutRef),
        {
          type: 'circletraining',
        },
        { merge: true }
      )
    )
  })
  it('Unauthorized user should not be able to delete workouts ', async function () {
    await assertFails(deleteDoc(doc(unauthedFirestore, workoutRef)))
  })
  it('Authorized user should not be able to delete workouts ', async function () {
    await assertFails(deleteDoc(doc(authedFirestore, workoutRef)))
  })
  it('Coach user should be able to delete workouts ', async function () {
    await assertSucceeds(deleteDoc(doc(coachFirestore, workoutRef)))
  })
  it('Admin user should be able to delete workouts ', async function () {
    await assertSucceeds(deleteDoc(doc(adminFirestore, workoutRef)))
  })
  describe('Participants subcollection', () => {
    it('Unathorized user should not be able to get participants', async function () {
      await assertFails(
        getDocs(collection(unauthedFirestore, `${workoutRef}/participants`))
      )
    })
    it('Authorized user should be able to get participants', async function () {
      await assertSucceeds(
        getDocs(collection(authedFirestore, `${workoutRef}/participants`))
      )
    })
    it('Coach user should be able to get participants', async function () {
      await assertSucceeds(
        getDocs(collection(coachFirestore, `${workoutRef}/participants`))
      )
    })
    it('Admin user should be able to get participants', async function () {
      await assertSucceeds(
        getDocs(collection(adminFirestore, `${workoutRef}/participants`))
      )
    })
    it('Unauthorized user should not be able to add participants', async function () {
      await assertFails(
        setDoc(doc(unauthedFirestore, `${workoutRef}/participants/${userId}`), {
          userId,
        })
      )
    })
    it('Authorized user should be able to add self as participant', async function () {
      await assertSucceeds(
        setDoc(doc(authedFirestore, `${workoutRef}/participants/${userId}`), {
          userId,
        })
      )
    })
    it('Coach user should be able to add self as participant', async function () {
      await assertSucceeds(
        setDoc(doc(coachFirestore, `${workoutRef}/participants/${userId}`), {
          userId,
        })
      )
    })
    it('Admin user should be able to add self as participant', async function () {
      await assertSucceeds(
        setDoc(doc(adminFirestore, `${workoutRef}/participants/${userId}`), {
          userId,
        })
      )
    })
    it('Unauthorized user should not be able to add other user as participant', async function () {
      await assertFails(
        setDoc(
          doc(unauthedFirestore, `${workoutRef}/participants/${otherUserId}`),
          {
            userId: otherUserId,
          }
        )
      )
    })
    it('Authorized user should not be able to add other user as participant', async function () {
      await assertFails(
        setDoc(
          doc(authedFirestore, `${workoutRef}/participants/${otherUserId}`),
          {
            userId: otherUserId,
          }
        )
      )
    })
    it('Coach user should be able to add other user as participant', async function () {
      await assertSucceeds(
        setDoc(
          doc(coachFirestore, `${workoutRef}/participants/${otherUserId}`),
          {
            userId: otherUserId,
          }
        )
      )
    })

    it('Admin user should be able to add other user as participant', async function () {
      await assertSucceeds(
        setDoc(
          doc(adminFirestore, `${workoutRef}/participants/${otherUserId}`),
          {
            userId: otherUserId,
          }
        )
      )
    })
    it('Unauthorized user should not be able to remove participants', async function () {
      await addParticipant()
      await assertFails(
        deleteDoc(
          doc(unauthedFirestore, `${workoutRef}/participants/${userId}`)
        )
      )
    })
    it('Authorized user should be able to remove self as participant', async function () {
      await addParticipant()
      await assertSucceeds(
        deleteDoc(doc(authedFirestore, `${workoutRef}/participants/${userId}`))
      )
    })

    it('Coach user should be able to remove self as participant', async function () {
      await addParticipant()
      await assertSucceeds(
        deleteDoc(doc(coachFirestore, `${workoutRef}/participants/${userId}`))
      )
    })

    it('Admin user should be able to remove self as participant', async function () {
      await addParticipant()
      await assertSucceeds(
        deleteDoc(doc(adminFirestore, `${workoutRef}/participants/${userId}`))
      )
    })

    it('Authorized user should not be able to remove other user from participants', async function () {
      await addParticipant(workoutId, otherUserId)
      await assertFails(
        deleteDoc(
          doc(authedFirestore, `${workoutRef}/participants/${otherUserId}`)
        )
      )
    })
    it('Coach user should be able to remove other user from participants', async function () {
      await addParticipant(workoutId, otherUserId)
      await assertSucceeds(
        deleteDoc(
          doc(coachFirestore, `${workoutRef}/participants/${otherUserId}`)
        )
      )
    })
    it('Admin user should be able to remove other user from participants', async function () {
      await addParticipant(workoutId, otherUserId)
      await assertSucceeds(
        deleteDoc(
          doc(adminFirestore, `${workoutRef}/participants/${otherUserId}`)
        )
      )
    })
    it('Unauthorized user should not be able to edit participant', async function () {
      await addParticipant()
      await assertFails(
        setDoc(
          doc(unauthedFirestore, `${workoutRef}/participants/${userId}`),
          {
            userId,
          },
          { merge: true }
        )
      )
    })
    it('Authorized user should not be able to edit participant', async function () {
      await addParticipant(workoutId, otherUserId)
      await assertFails(
        setDoc(
          doc(authedFirestore, `${workoutRef}/participants/${otherUserId}`),
          {
            userId,
          },
          { merge: true }
        )
      )
    })
    it('Coach user should be able to edit participant', async function () {
      await addParticipant(workoutId, otherUserId)
      await assertSucceeds(
        setDoc(
          doc(coachFirestore, `${workoutRef}/participants/${otherUserId}`),
          {
            userId,
          },
          { merge: true }
        )
      )
    })
    it('Admin user should be able to edit participant', async function () {
      await addParticipant(workoutId, otherUserId)
      await assertSucceeds(
        setDoc(
          doc(adminFirestore, `${workoutRef}/participants/${otherUserId}`),
          {
            userId,
          },
          { merge: true }
        )
      )
    })
  })
})
describe('Other firestore tests', function () {
  it('No user should be able to create a new collection', async function () {
    await assertFails(
      addDoc(collection(unauthedFirestore, `newCollection`), {})
    )
    await assertFails(addDoc(collection(authedFirestore, `newCollection`), {}))
    await assertFails(addDoc(collection(coachFirestore, `newCollection`), {}))
    await assertFails(addDoc(collection(adminFirestore, `newCollection`), {}))
  })
})
