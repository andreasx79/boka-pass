import {
  Alert,
  AlertProps,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Snackbar,
} from '@mui/material'
import {
  DataGrid,
  GridColDef,
  GridRowModel,
  GridToolbar,
} from '@mui/x-data-grid'
import { doc, setDoc } from 'firebase/firestore'
import { useCallback, useRef, useState } from 'react'
import { PublicUserExtended, useUsers } from '../../../providers/users'
import { firestore } from '../../firebaseInit'

function computeMutation(newRow: GridRowModel, oldRow: GridRowModel) {
  if (JSON.stringify(newRow) === JSON.stringify(oldRow)) return null
  return 'Spara ändring för ' + newRow.email
}

const updateUser = (user: PublicUserExtended) => {
  const userRef = doc(firestore, 'users', user.uid)
  return setDoc(userRef, user, { merge: true })
}

const columns: GridColDef[] = [
  { field: 'uid', headerName: 'ID', flex: 60, hide: true },
  { field: 'displayName', headerName: 'Namn', flex: 180, editable: true },
  { field: 'email', headerName: 'E-mail', flex: 230 },
  {
    field: 'phoneNumber',
    headerName: 'Telefonnummer',
    flex: 130,
    editable: true,
  },
  {
    field: 'isAdmin',
    headerName: 'Admin',
    type: 'boolean',
    flex: 70,
  },
  {
    field: 'isCoach',
    headerName: 'Tränare',
    type: 'boolean',
    flex: 70,
  },
  {
    field: 'credits',
    headerName: 'Credit',
    type: 'number',
    flex: 80,
    editable: true,
  },
  { field: 'photoURL', headerName: 'Profilbild', flex: 150, editable: true },
]

export default function UserTable() {
  const { usersExt, loading, error } = useUsers()
  const noButtonRef = useRef<HTMLButtonElement>(null)
  const [promiseArguments, setPromiseArguments] = useState<any>(null)

  const [snackbar, setSnackbar] = useState<Pick<
    AlertProps,
    'children' | 'severity'
  > | null>(null)

  const handleCloseSnackbar = () => setSnackbar(null)

  const processRowUpdate = useCallback(
    (newRow: GridRowModel, oldRow: GridRowModel) =>
      new Promise<GridRowModel>((resolve, reject) => {
        const mutation = computeMutation(newRow, oldRow)
        if (mutation) {
          setPromiseArguments({ resolve, reject, newRow, oldRow })
        } else {
          resolve(oldRow)
        }
      }),
    []
  )

  const handleNo = () => {
    const { oldRow, resolve } = promiseArguments
    resolve(oldRow)
    setPromiseArguments(null)
  }

  const handleYes = async () => {
    const { newRow, oldRow, reject, resolve } = promiseArguments
    try {
      await updateUser(newRow)
      setSnackbar({ children: 'Användare uppdaterad', severity: 'success' })
      setPromiseArguments(null)
      resolve(newRow)
    } catch (error) {
      setSnackbar({
        children: 'Användaren kunde inte uppdateras',
        severity: 'error',
      })
      reject(oldRow)
      setPromiseArguments(null)
    }
  }

  const handleEntered = () => {
    noButtonRef.current?.focus()
  }

  const renderConfirmDialog = () => {
    if (!promiseArguments) {
      return null
    }

    const { newRow, oldRow } = promiseArguments
    const mutation = computeMutation(newRow, oldRow)

    return (
      <Dialog
        maxWidth="xs"
        TransitionProps={{ onEntered: handleEntered }}
        open={!!promiseArguments}>
        <DialogTitle>Are you sure?</DialogTitle>
        <DialogContent dividers>{mutation}</DialogContent>
        <DialogActions>
          <Button ref={noButtonRef} onClick={handleNo}>
            No
          </Button>
          <Button onClick={handleYes}>Yes</Button>
        </DialogActions>
      </Dialog>
    )
  }

  return (
    <Box mt={2} height={650} width={'100%'} mb={7}>
      <h4>Användartabell</h4>
      {renderConfirmDialog()}
      {!error && (
        <DataGrid
          experimentalFeatures={{ newEditingApi: true }}
          hideFooterSelectedRowCount
          components={{ Toolbar: GridToolbar }}
          processRowUpdate={processRowUpdate}
          loading={loading}
          editMode="row"
          pageSize={10}
          rowsPerPageOptions={[10]}
          columns={columns}
          getRowId={(row) => row.uid}
          rows={usersExt}
        />
      )}
      {error && <DataGrid error={error} columns={[]} rows={[]} />}
      {!!snackbar && (
        <Snackbar
          open
          onClick={handleCloseSnackbar}
          onClose={handleCloseSnackbar}
          autoHideDuration={6000}>
          <Alert {...snackbar} onClose={handleCloseSnackbar} />
        </Snackbar>
      )}
    </Box>
  )
}
