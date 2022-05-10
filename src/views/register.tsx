import { useState } from 'react'
import { 
  Box, 
  Container, 
  FormControl, 
  IconButton, 
  InputAdornment, 
  InputLabel,
  OutlinedInput, 
  Typography
} from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton';
import { 
  ArrowBack,
  PersonAdd,
  Visibility, 
  VisibilityOff
} from '@mui/icons-material'
import { Link as RouterLink } from 'react-router-dom'
import { 
  AuthError,
  createUserWithEmailAndPassword
} from '@firebase/auth'

import { auth } from '../firebase'
import Loading from './loading'

export default function Register() {
  const [loading, setLoading] = useState<boolean>(false)
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [loadingFullscreen, setLoadingFullscreen] = useState<boolean>(false)

  const handleShowPassword = () => setShowPassword(!showPassword)

  const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) =>
    e.preventDefault()

  const handleRegisterAccount = async () => {
    setLoading(true)
    setShowPassword(false)
    try {
      await createUserWithEmailAndPassword(auth, email, password)
      setLoading(false)
    } catch (e) {
      const error = e as AuthError
      console.log(error)
      setLoading(false)
    }
  }

  if (loadingFullscreen) return <Loading />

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
        <PersonAdd fontSize="large" color="disabled" />
        <Typography variant="h6" component="h1" ml={2}>
          Registrera konto
        </Typography>
      </Box>
      
      <FormControl fullWidth sx={{ mt: 2 }} variant="outlined">
        <InputLabel htmlFor="email">E-post</InputLabel>
        <OutlinedInput
          id="email"
          label="E-post"
          value={email}
          onChange={e => setEmail(e.target.value)}
          disabled={loading}
        />
      </FormControl>

      <FormControl fullWidth sx={{ mt: 2 }} variant="outlined">
        <InputLabel htmlFor="password">Lösenord</InputLabel>
        <OutlinedInput
          id="password"
          label="Lösenord"
          value={password}
          type={showPassword ? 'text' : 'password'}
          onChange={e => setPassword(e.target.value)}
          onKeyUp={e => e.key === 'Enter' && handleRegisterAccount()}
          disabled={loading}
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
          onClick={handleRegisterAccount}
        >
          Registrera
        </LoadingButton>
      </Box>
    </Container>
  )
}
