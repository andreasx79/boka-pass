import { Box, Button, FormControl, Stack, TextField } from '@mui/material'

import { doc, setDoc } from 'firebase/firestore'
import { useState } from 'react'
import { PublicUserExtended, useUsers } from '../../../providers/users'
import { firestore } from '../../firebaseInit'
import Loading from '../../views/loading'
import UsersAutocomplete from '../input/users-autocomplete'

export default function CreditsAdd() {
  const { usersExt, loading: loadingUsers, error: errorUsers } = useUsers()

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<boolean>(false)
  const [noCreditInput, setNoCreditInput] = useState<boolean>(true)

  const [user, setUser] = useState<PublicUserExtended>()
  const [newCredits, setNewCredits] = useState<number>()
  const [oldCredits, setOldCredits] = useState<number>()

  const handleSave = async () => {
    setLoading(true)
    const docRef = doc(firestore, '/users', user!.uid)
    setDoc(docRef, { credits: newCredits }, { merge: true }).then(() =>
      setOldCredits(newCredits)
    )
    setLoading(false)
  }

  const handleChangeCredits = (event: any) => {
    let credits = event.target.value

    !isFinite(credits) ? setError(true) : setError(false)
    credits === '' ? setNoCreditInput(true) : setNoCreditInput(false)

    setNewCredits(credits)
  }

  if (loadingUsers) return <Loading />

  return (
    <Box mt={2}>
      <h4>Lägg till credits</h4>
      <Box>
        <FormControl fullWidth variant="outlined">
          <Box>
            <UsersAutocomplete
              id={'add-credits-to-users'}
              key={'add-credits-to-users'}
              label={'Användare'}
              users={usersExt}
              usersLoading={loadingUsers}
              usersError={errorUsers!}
              componentLoading={loading}
              multiple={false}
              onChangeCallback={(e: any, v: PublicUserExtended) => {
                setUser(v)
                if (v) setOldCredits(v.credits)
              }}
            />
          </Box>
          {user && (
            <Box mt={2}>
              <Stack direction="row" spacing={2}>
                <TextField
                  label="Credits"
                  value={oldCredits}
                  onChange={() => console.log('value is changed: ANIMATE')}
                  InputProps={{
                    readOnly: true,
                  }}
                />
                <TextField
                  onChange={handleChangeCredits}
                  label="Nya Credits"
                  variant="outlined"
                  error={error}
                  helperText={error ? 'Måste vara siffra' : ''}
                  fullWidth
                />
              </Stack>
              <Stack
                mt={2}
                direction="row"
                spacing={1}
                justifyContent="flex-end"
              >
                <Button
                  disabled={error || noCreditInput || loading}
                  onClick={handleSave}
                  variant="outlined"
                >
                  Spara
                </Button>
              </Stack>
            </Box>
          )}
        </FormControl>
      </Box>
    </Box>
  )
}
