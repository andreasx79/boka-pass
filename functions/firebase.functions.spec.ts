// const tester = require('firebase-functions-test')()
import { createUser } from './index'
import functionsTest from 'firebase-functions-test'

// Extracting `wrap` out of the lazy-loaded features
const test = functionsTest()
afterAll(() => {
  test.cleanup()
})
it('my unit tester', async () => {
  const wrappedFirebaseFunction = test.wrap(createUser)

  const user = await test.auth.exampleUserRecord()
  console.log(user)
  await wrappedFirebaseFunction(user)
})

it('my unit test', async () => {
  expect(1).toBe(1)
})
