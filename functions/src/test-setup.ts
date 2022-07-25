import * as admin from 'firebase-admin'
import path = require('path')
import { initializeApp } from 'firebase-admin/app'

const serviceAccount = path.resolve(
  __dirname,
  '../../test-service-account.json'
)
initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: 'test-boka-pass',
})
