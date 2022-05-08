import { useRef, useState } from 'react'
import { 
  Alert,
  Box, 
  Container, 
  FormControl, 
  IconButton, 
  InputAdornment, 
  InputLabel, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  OutlinedInput,
  Snackbar
} from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton';
import { 
  Visibility, 
  VisibilityOff,
  Close,
  PersonAdd,
  Google,
  Help
} from '@mui/icons-material'
import { 
  AuthError,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithRedirect,
} from 'firebase/auth'
import { Link as RouterLink } from 'react-router-dom'

import src from '../assets/ssk.png'
import { auth } from '../firebase'
import Loading from './loading';

export default function Login() {
  const [loading, setLoading] = useState<boolean>(false)
  const [loadingFullscreen, setLoadingFullscreen] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [emailError, setEmailError] = useState<boolean>(false)
  const [passwordError, setPasswordError] = useState<boolean>(false)
  const passwordRef = useRef<HTMLInputElement>(null)

  const handleShowPassword = () => setShowPassword(!showPassword)

  const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) =>
    e.preventDefault()

  const handleSignInEmail = async () => {
    setError('')
    setEmailError(false)
    setPasswordError(false)
    setLoading(true)
    setShowPassword(false)

    try {
      await signInWithEmailAndPassword(auth, email, password)
      setLoading(false)
    } catch (e) {
      const error = e as AuthError
      let message: string

      switch (error.code) {
        case 'auth/invalid-email':
          message = 'Du har inte skrivit en giltig e-post'
          setEmailError(true)
          break

        case 'auth/user-not-found':
          message = 'E-post kunde inte hittas'
          setEmailError(true)
          break

        default:
          message = 'Någonting gick fel, kontrollera e-post och lösenord'
      }

      setError(message)
      setLoading(false)
    }
  }
  
  const handleSignInGoogle = () => {
    setLoadingFullscreen(true)
    const provider = new GoogleAuthProvider()
    provider.addScope('profile')
    provider.addScope('email')
    signInWithRedirect(auth, provider)
  }

  if (loadingFullscreen) return <Loading />

  return (
    <Container maxWidth="xs">
      <Box sx={{
        display: 'flex',
        justifyContent: 'center',
        marginY: 4,
      }}>
        <Box sx={{
          width: 128,
          height: 128
        }}>
          <img
            src={src}
            alt="Sunderby Sportklubb"
          />
        </Box>
      </Box>
      
      <FormControl fullWidth variant="outlined">
        <InputLabel htmlFor="email" error={emailError}>E-post</InputLabel>
        <OutlinedInput
          id="email"
          label="E-post"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyUp={e => e.key === 'Enter' && passwordRef.current && passwordRef.current.focus()}
          disabled={loading}
          error={emailError}
        />
      </FormControl>

      <FormControl fullWidth sx={{ mt: 2 }} variant="outlined">
        <InputLabel htmlFor="password" error={passwordError}>Lösenord</InputLabel>
        <OutlinedInput
          ref={passwordRef}
          id="password"
          label="Lösenord"
          value={password}
          type={showPassword ? 'text' : 'password'}
          onChange={e => setPassword(e.target.value)}
          onKeyUp={e => e.key === 'Enter' && handleSignInEmail()}
          disabled={loading}
          error={passwordError}
          endAdornment={
            <InputAdornment position="end">
              <IconButton
                aria-label="toggle password visibility"
                onClick={handleShowPassword}
                onMouseDown={handleMouseDown}
                disabled={loading}
                edge="end"
              >
                {showPassword ? <Visibility /> : <VisibilityOff />}
              </IconButton>
            </InputAdornment>
          }
        />
      </FormControl>

      <Box mt={2}>
        <LoadingButton
          fullWidth
          size="large"
          loading={loading}
          variant="contained"
          disabled={loading}
          onClick={handleSignInEmail}
        >
          Logga in
        </LoadingButton>
      </Box>

      <Box mt={2}>
        <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton component={RouterLink} to="/forgot">
              <ListItemIcon>
                <Help />
              </ListItemIcon>
              <ListItemText primary="Glömt lösenordet?" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton component={RouterLink} to="/register">
              <ListItemIcon>
                <PersonAdd />
              </ListItemIcon>
              <ListItemText primary="Registrera konto" />
            </ListItemButton>
          </ListItem>

          <ListItem 
            disablePadding 
            onClick={handleSignInGoogle}
          >
            <ListItemButton>
              <ListItemIcon>
                <Google />
              </ListItemIcon>
              <ListItemText primary="Logga in med Google" />
            </ListItemButton>
          </ListItem>
        </List>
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
