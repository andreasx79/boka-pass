import { Box, Container, Divider, Grid } from '@mui/material'
import { httpsCallable } from 'firebase/functions'
import { useUsers } from '../../providers/users'
import CreditsAdd from '../components/admin/credits-add'

import RoleModifier from '../components/admin/role-modifier'
import UserTable from '../components/admin/user-table'
import { functions } from '..'
import { useAuth } from '../providers/auth'
import { Navigate } from 'react-router-dom'

export default function Admin() {
  const { usersExt, loading, error } = useUsers()
  const { admin } = useAuth()

  if (!admin) return <Navigate to="/" replace></Navigate>

  return (
    <Container maxWidth="md" sx={{ position: 'relative' }}>
      <Box sx={{ height: 14 }} />
      <Grid key={'roles'} container spacing={1} justifyContent="flex-start">
        <Grid item xs={12}>
          <h3>Administratörsverktyg</h3>{' '}
        </Grid>
        <Grid key={'user-table'} item xs={12} sm={12} md={12}>
          <UserTable />
        </Grid>
        <Grid key={'credits-add'} item xs={12} sm={3.5} md={3.5}>
          <CreditsAdd />
        </Grid>
        <Grid
          item
          xs={0.5}
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
          <Divider orientation="vertical" />
        </Grid>
        <Grid key={'roles-add'} item xs={12} sm={3.75} md={3.75}>
          <RoleModifier
            label="Lägg till roll"
            admin={{
              role: 'Administratör',
              users: usersExt.filter((u) => !u.isAdmin),
              modifierFunction: httpsCallable(functions, 'makeAdmins'),
              usersLoading: loading,
              usersError: error!,
            }}
            coach={{
              role: 'Tränare',
              users: usersExt.filter((u) => !u.isCoach),
              modifierFunction: httpsCallable(functions, 'makeCoaches'),
              usersLoading: loading,
              usersError: error!,
            }}
          />
        </Grid>
        <Grid
          item
          xs={0.5}
          container
          direction="row"
          justifyContent="center"
          alignItems="center"
        >
          <Divider orientation="vertical" />
        </Grid>
        <Grid key={'roles-revoke'} item xs={12} sm={3.75} md={3.75}>
          <RoleModifier
            label="Ta bort roll"
            admin={{
              role: 'Administratör',
              users: usersExt.filter((u) => u.isAdmin),
              modifierFunction: httpsCallable(functions, 'removeAdmins'),
              usersLoading: loading,
              usersError: error!,
            }}
            coach={{
              role: 'Tränare',
              users: usersExt.filter((u) => u.isCoach),
              modifierFunction: httpsCallable(functions, 'removeCoaches'),
              usersLoading: loading,
              usersError: error!,
            }}
          />
        </Grid>
      </Grid>
      <Box sx={{ height: 64 }} />
    </Container>
  )
}
