import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { 
  Box,
  Container,
  Divider,
} from '@mui/material'

import Loading from './loading'
import AccountAdmins from '../components/account-admins'
import AccountSettings from '../components/account-settings'
import AccountImage from '../components/account-image'
import AccountUser from '../components/account-user'
import AccountLogout from '../components/account-logout'

export default function Account() {
  const [loading, setLoading] = useState(false)

  if (loading) return <Loading/>

  return (
    <Container maxWidth="xs" sx={{ position: 'relative' }}>
      <AccountLogout onSignout={() => setLoading(true)} />
      <AccountImage />
      <AccountUser />
      <Divider />
      <AccountSettings />
      <AccountAdmins />
      <Box sx={{ height: 64 }} />
    </Container>
  )
}
