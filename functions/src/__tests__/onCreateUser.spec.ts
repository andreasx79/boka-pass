import * as _test from 'firebase-functions-test'
import { firestore as _firestore } from 'firebase-admin'
import { onCreateUser } from '../onCreateUser'

const test = _test()
const firestore = _firestore()

afterAll(() => {
  test.cleanup()
})
describe('onCreateUser', () => {
  it('should correctly add user with all fields in firestore', async () => {
    const wrappedOnCreateUser = test.wrap(onCreateUser)
    const exampleUser = test.auth.exampleUserRecord()
    let userObject: any = {}

    //User record is readonly so we need to create a new object to change fields
    Object.assign(userObject, exampleUser.toJSON())
    userObject.displayName = 'tester'
    userObject.photoURL = 'test'
    userObject.phoneNumber = '0123456789'
    const user = test.auth.makeUserRecord(userObject)

    await wrappedOnCreateUser(user)
    const snapshot = await firestore.collection('users').doc(user.uid).get()
    expect(snapshot.exists).toBe(true)
    expect(snapshot.id).toBe(user.uid)
    const dbUser: any = snapshot.data()
    expect(dbUser.uid).toBe(user.uid)
    expect(dbUser.email).toBe(user.email)
    expect(dbUser.displayName).toBe(user.displayName)
    expect(dbUser.photoURL).toBe(user.photoURL)
    expect(dbUser.phoneNumber).toBe(user.phoneNumber)
    expect(dbUser.coach).toBe(false)
    expect(dbUser.admin).toBe(false)
    expect(dbUser.credits).toBe(0)
  })
})
