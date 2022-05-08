import { 
  ArrowBack, 
  Close, 
  Help 
} from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import { 
  Alert,
  Box, 
  Container, 
  FormControl, 
  IconButton, 
  InputLabel, 
  OutlinedInput, 
  Snackbar, 
  Typography 
} from '@mui/material'
import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { AuthError, sendPasswordResetEmail } from 'firebase/auth'

import { auth } from '../firebase'

export default function Forgot() {
  const [loading, setLoading] = useState<boolean>(false)
  const [email, setEmail] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [emailError, setEmailError] = useState<boolean>(false)

  const handleForgotPassword = async () => {
    setEmailError(false)
    setLoading(true)
    try {
      await sendPasswordResetEmail(auth, email)
      setLoading(false)
    } catch (e) {
      const error = e as AuthError
      let message: string

      switch (error.code) {
        case 'auth/missing-email':
          message = 'Du måste fylla i e-post'
          setEmailError(true)
          break

        case 'auth/user-not-found':
          message = 'E-post finns inte registrerad'
          setEmailError(true)
          break

        default:
          message = 'Någonting gick fel'
      }
      
      setError(message)
      setLoading(false)
    }
  }

  return (
    <Container maxWidth="xs">
      <Box ml={-2}>
        <IconButton 
          component={RouterLink} 
          to="/login"
          aria-label="delete" 
          size="large"
        >
          <ArrowBack />
        </IconButton>
      </Box>

      <Box 
        mt={1} 
        sx={{
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <Help fontSize="large" color="disabled" />
        <Typography variant="h6" component="h1" ml={2}>
          Glömt lösenordet?
        </Typography>
      </Box>

      <Typography variant="body1" component="p" mt={1}>
        Fyll i din mail och följ sedan instruktionerna för att återställa ditt lösenord.
      </Typography>
      
      <FormControl fullWidth sx={{ mt: 2 }} variant="outlined">
        <InputLabel htmlFor="email" error={emailError}>Email</InputLabel>
        <OutlinedInput
          id="email"
          label="Email"
          onChange={e => setEmail(e.target.value)}
          onKeyUp={e => e.key === 'Enter' && handleForgotPassword()}
          disabled={loading}
          error={emailError}
        />
      </FormControl>

      <Box mt={2}>
        <LoadingButton
          fullWidth
          size="large"
          loading={loading}
          variant="contained"
          disabled={loading}
          onClick={handleForgotPassword}
        >
          Skicka
        </LoadingButton>
      </Box>

      <Snackbar 
        open={error !== ''} 
        autoHideDuration={6000} 
        onClose={() => setError('')}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          severity="error"
          action={
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={() => setError('')}
            >
              <Close />
            </IconButton>
          }
        >
          {error}
        </Alert>
      </Snackbar>
    </Container>
  )
}
