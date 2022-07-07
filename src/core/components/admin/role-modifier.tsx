import { Box, Button, FormControl, Stack } from '@mui/material'
import { HttpsCallable } from 'firebase/functions'
import { useState } from 'react'
import { PublicUser } from '../../../providers/users'
import { useAuth } from '../../providers/auth'
import UsersAutocomplete from '../input/users-autocomplete'

interface Role {
  role: string
  modifierFunction: HttpsCallable<unknown, unknown>
  users: PublicUser[]
  usersLoading: boolean
  usersError: string
}

interface RoleModifierProps {
  label: string
  admin: Role
  coach: Role
}

export default function RoleModifier(props: RoleModifierProps) {
  const { admin: isAdmin } = useAuth()

  const { label, admin, coach } = props

  const [adminInput, setAdminInput] = useState<PublicUser[]>([])
  const [coachInput, setCoachInput] = useState<PublicUser[]>([])
  const [adminLoading, setAdminLoading] = useState(false)
  const [coachLoading, setCoachLoading] = useState(false)

  const handleSaveAdmin = async () => {
    try {
      setAdminLoading(true)
      await admin.modifierFunction({ uids: adminInput.map((u) => u.uid) })
    } catch (error) {
      console.log(error)
    } finally {
      setAdminInput([])
      setAdminLoading(false)
    }
  }

  const handleSaveCoach = async () => {
    try {
      setCoachLoading(true)
      await coach.modifierFunction({ uids: coachInput.map((u) => u.uid) })
    } catch (error) {
      console.log(error)
    } finally {
      setCoachInput([])
      setCoachLoading(false)
    }
  }

  const handleSave = () => {
    if (adminInput.length > 0) handleSaveAdmin()
    if (coachInput.length > 0) handleSaveCoach()
  }

  if (!isAdmin) return null

  return (
    <Box mt={2}>
      <h4>{label}</h4>
      <Box>
        <FormControl fullWidth variant="outlined">
          <Box>
            <UsersAutocomplete
              id="admins"
              label={admin.role}
              users={admin.users}
              value={adminInput}
              usersLoading={admin.usersLoading}
              usersError={admin.usersError!}
              componentLoading={adminLoading}
              multiple={true}
              onChangeCallback={(e, v) => {
                setAdminInput(v)
              }}
            />
          </Box>
          <Box mt={2}>
            <UsersAutocomplete
              id="coaches"
              label={coach.role}
              users={coach.users}
              value={coachInput}
              usersLoading={coach.usersLoading}
              usersError={coach.usersError!}
              componentLoading={coachLoading}
              multiple={true}
              onChangeCallback={(e, v) => {
                setCoachInput(v)
              }}
            />
          </Box>
          <Stack mt={2} direction="row" spacing={1} justifyContent="flex-end">
            <Button
              disabled={adminLoading || coachLoading}
              variant="outlined"
              onClick={handleSave}>
              Spara
            </Button>
          </Stack>
        </FormControl>
      </Box>
    </Box>
  )
}
