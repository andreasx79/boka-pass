import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { 
  Button, 
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
} from '@mui/material'

import { auth } from '../firebase'
import { useAuth } from '../providers/auth'
import Loading from './loading'
import AccountAdmins from '../components/account-admins'
import AccountSettings from '../components/account-settings'
import AccountImage from '../components/account-image'
import AccountUser from '../components/account-user'
import AccountLogout from '../components/account-logout'

export default function Account() {
  const [loading, setLoading] = useState(false)
  const [logoutDialog, setLogoutDialog] = useState(false)

  if (loading) return <Loading/>

  return (
    <Container maxWidth="xs">
      <AccountLogout onSignout={() => setLoading(true)} />
      <AccountImage />
      <AccountUser />
      <Divider />
      <AccountSettings />
      <Divider />
      <AccountAdmins />
    </Container>
  )
}
