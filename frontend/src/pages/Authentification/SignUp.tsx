import React, { useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import {
  Box,
  IconButton,
  InputAdornment,
  styled,
  TextField,
  Theme,
  Typography,
  useTheme
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import PrimaryButton from '../../components/button/PrimaryButton';
import { geogamesBlue } from '../../theme';
import {
  authentificationStore,
  signUp
} from '../../store/slices/authentificationSlice';
import { AppDispatch } from '../../store/store';

const PageTitle = styled(Typography)(() => ({
  fontSize: '1.8rem'
}));

const PageSubtitle = styled(Typography)(() => ({
  paddingBottom: 10
}));

const SignUp = () => {
  const navigate = useNavigate();
  const theme: Theme = useTheme();
  const dispatch: AppDispatch = useDispatch();
  const { token } = useSelector(authentificationStore);
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [usernameError, setUsernameError] = useState(false);
  const passwordErrorMessage: string =
    'Le mot de passe doit contenir entre 8 et 64 caractères, dont une majuscule, une minuscule, un chiffre et un caractère spécial.';
  const usernameErrorMessage: string =
    'Le pseudo doit contenir entre 2 et 20 caractères, avec au moins une lettre. Seules les lettres, chiffres, tirets et underscores sont autorisés.';

  const isPasswordValid = (passwordInput: string) => {
    // Validation : At least 8 characters, one uppercase, one lowercase, one number, one special character
    // Maximum length: 64 characters
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,64}$/;
    if (passwordRegex.test(passwordInput)) return true;
    else return false;
  };

  const isUsernameValid = (usernameInput: string) => {
    // Validation : Username must contain 2-20 characters including at least one letter.
    // Allowed characters: letters (a-z, A-Z), numbers (0-9), dashes (-), underscores (_).
    // No spaces allowed.
    const usernameRegex = /^(?=.*[a-zA-Z])[a-zA-Z0-9_-]{2,20}$/;
    if (usernameRegex.test(usernameInput)) return true;
    else return false;
  };

  const handleSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = data.get('email') as string;
    if (!isPasswordValid(password)) {
      alert(passwordErrorMessage);
      return;
    }
    if (!isUsernameValid(username)) {
      alert(usernameErrorMessage);
      return;
    }
    dispatch(signUp({ username: username, email: email, password: password }));
  };

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setPassword(value);

    const isValid = isPasswordValid(value);
    setPasswordError(!isValid);
  };

  const handleUsernameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setUsername(value);

    const isValid = isUsernameValid(value);
    setUsernameError(!isValid);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  useEffect(() => {
    if (token !== '') {
      // Store identity in local storage
      localStorage.setItem('authToken', token);
      // Redirect to Geogames home page
      navigate('/profile-creation');
    }
  }, [token]);

  return (
    <Box
      component="form"
      onSubmit={handleSignUp}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        maxWidth: 400,
        margin: '0 auto'
      }}
    >
      <PageTitle variant="h1" sx={{ paddingTop: 0 }}>
        Créer un compte
      </PageTitle>
      <PageSubtitle variant="h2">
        Explore le monde, un quiz à la fois
      </PageSubtitle>
      <TextField
        label="Pseudo"
        name="username"
        type="text"
        autoComplete="off"
        variant="outlined"
        value={username}
        onChange={handleUsernameChange}
        fullWidth
        required
        error={usernameError}
        helperText={usernameError ? usernameErrorMessage : ''}
        slotProps={{
          inputLabel: {
            style: { color: usernameError ? 'red' : theme.palette.primary.main }
          },
          formHelperText: {
            style: { color: usernameError ? 'red' : 'inherit' }
          }
        }}
      />
      <TextField
        label="Adresse e-mail"
        name="email"
        type="email"
        variant="outlined"
        fullWidth
        required
        slotProps={{
          input: {
            style: { color: '#000' }
          },
          inputLabel: {
            style: { color: '#000' }
          }
        }}
      />
      <TextField
        label="Mot de passe"
        name="password"
        autoComplete="new-password"
        type={showPassword ? 'text' : 'password'}
        variant="outlined"
        value={password}
        onChange={handlePasswordChange}
        fullWidth
        required
        error={passwordError}
        helperText={passwordError ? passwordErrorMessage : ''}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={togglePasswordVisibility} edge="end">
                  {showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            )
          },
          formHelperText: {
            style: { color: passwordError ? 'red' : 'inherit' }
          },
          inputLabel: {
            style: { color: passwordError ? 'red' : theme.palette.primary.main }
          }
        }}
      />
      <PrimaryButton type="submit" variant="contained" fullWidth size="large">
        Créer un compte
      </PrimaryButton>
      <Typography variant="body2">
        Vous avez déjà un compte ?{' '}
        <RouterLink
          to="/"
          style={{
            color: geogamesBlue,
            fontWeight: 'bold'
          }}
        >
          Connectez vous !
        </RouterLink>
      </Typography>
    </Box>
  );
};
export default SignUp;
