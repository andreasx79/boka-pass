import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Alert,
  Box,
  Container,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Snackbar,
  Typography,
} from "@mui/material";
import LoadingButton from "@mui/lab/LoadingButton";
import {
  ArrowBack,
  Close,
  PersonAdd,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import { useRegisterEmail } from "../hooks/auth";

export default function Register() {
  const [registerEmail, loadingRegister, errorRegister, clearErrorRegister] =
    useRegisterEmail();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showPasswordButton, setShowPasswordButton] = useState(false);

  const handleShowPassword = () => setShowPassword(!showPassword);

  const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) =>
    e.preventDefault();

  const handleRegisterAccount = async () => {
    setShowPassword(false);
    registerEmail(email, password, name);
  };

  return (
    <Container maxWidth="xs">
      <Box ml={-1} mt={1}>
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
          alignItems: 'center',
        }}
      >
        <PersonAdd fontSize="large" color="disabled" />
        <Typography variant="h6" component="h1" ml={2}>
          Registrera konto
        </Typography>
      </Box>

      <FormControl fullWidth sx={{ mt: 2 }} variant="outlined">
        <InputLabel htmlFor="name" error={!!errorRegister?.name || !!errorRegister?.other}>
          Namn
        </InputLabel>
        <OutlinedInput
          id="name"
          label="Namn"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={loadingRegister}
          error={!!errorRegister?.name || !!errorRegister?.other}
        />
      </FormControl>

      <FormControl fullWidth sx={{ mt: 2 }} variant="outlined">
        <InputLabel htmlFor="email" error={!!errorRegister?.email || !!errorRegister?.other}>
          E-post
        </InputLabel>
        <OutlinedInput
          id="email"
          label="E-post"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loadingRegister}
          error={!!errorRegister?.email || !!errorRegister?.other}
        />
      </FormControl>

      <FormControl fullWidth sx={{ mt: 2 }} variant="outlined">
        <InputLabel htmlFor="password">Lösenord</InputLabel>
        <OutlinedInput
          id="password"
          label="Lösenord"
          value={password}
          type={showPassword ? 'text' : 'password'}
          onFocus={() => setShowPasswordButton(true)}
          onBlur={() => setShowPasswordButton(false)}
          onChange={(e) => setPassword(e.target.value)}
          onKeyUp={(e) => e.key === 'Enter' && handleRegisterAccount()}
          disabled={loadingRegister}
          endAdornment={
            showPasswordButton && (
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleShowPassword}
                  onMouseDown={handleMouseDown}
                  disabled={loadingRegister}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            )
          }
        />
      </FormControl>

      <Box mt={2}>
        <LoadingButton
          fullWidth
          size="large"
          loading={loadingRegister}
          variant="contained"
          disabled={loadingRegister}
          onClick={handleRegisterAccount}
        >
          Registrera
        </LoadingButton>
      </Box>

      <Snackbar
        open={!!errorRegister}
        autoHideDuration={6000}
        onClose={clearErrorRegister}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          severity="error"
          action={
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={clearErrorRegister}
            >
              <Close />
            </IconButton>
          }
        >
          {errorRegister?.name}
          {errorRegister?.email}
          {errorRegister?.password}
          {errorRegister?.other}
        </Alert>
      </Snackbar>
    </Container>
  )
}
