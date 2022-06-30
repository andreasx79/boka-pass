import { Box } from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import { useUsers } from '../../../providers/users'

export default function UserTable() {
  const { usersExt, loading, error } = useUsers()

  const rows = usersExt.map((user) => {
    return {
      id: user.uid,
      displayName: user.displayName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      isAdmin: user.isAdmin,
      isCoach: user.isCoach,
      credits: user.credits,
    }
  })

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', flex: 60, hide: true },
    { field: 'displayName', headerName: 'Namn', flex: 180 },
    { field: 'email', headerName: 'E-mail', flex: 230 },
    { field: 'phoneNumber', headerName: 'Telefonnummer', flex: 130 },
    { field: 'isAdmin', headerName: 'Admin', type: 'boolean', flex: 70 },
    { field: 'isCoach', headerName: 'Tränare', type: 'boolean', flex: 70 },
    { field: 'credits', headerName: 'Credit', type: 'number', flex: 80 },
  ]

  return (
    <Box mt={2} height={400} width={'100%'} mb={7}>
      <h4>Användartabell</h4>
      {!error && (
        <DataGrid
          hideFooterSelectedRowCount
          loading={loading}
          pageSize={10}
          rowsPerPageOptions={[10]}
          columns={columns}
          rows={rows}
        />
      )}
      {error && (
        <DataGrid
          error={error}
          columns={[]}
          rows={[]}
        />
      )}
    </Box>
  )
}
