import React, { useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import {
  Box,
  IconButton,
  InputAdornment,
  styled,
  TextField,
  Typography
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
  const dispatch: AppDispatch = useDispatch();
  const { token } = useSelector(authentificationStore);
  const [showPassword, setShowPassword] = React.useState(false);

  const handleSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const username = data.get('username') as string;
    const email = data.get('email') as string;
    const password = data.get('password') as string;
    dispatch(signUp({ username: username, email: email, password: password }));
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
        type={showPassword ? 'text' : 'password'}
        variant="outlined"
        fullWidth
        required
        slotProps={{
          input: {
            style: { color: '#000' },
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={togglePasswordVisibility} edge="end">
                  {showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            )
          },
          inputLabel: {
            style: { color: '#000' }
          }
        }}
      />
      <PrimaryButton type="submit" variant="contained" fullWidth size="large">
        Créer un compte
      </PrimaryButton>
      <Typography variant="body2">
        Vous avez déjà un compte ?{' '}
        <RouterLink
          to="/sign-in"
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
