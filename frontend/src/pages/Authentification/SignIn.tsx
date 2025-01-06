import React, { useEffect } from 'react';
import { Visibility, VisibilityOff, Google } from '@mui/icons-material';
import {
  Box,
  IconButton,
  InputAdornment,
  styled,
  TextField,
  Typography,
  useTheme
} from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import PrimaryButton from '../../components/button/PrimaryButton';
import SecondaryButton from '../../components/button/SecondaryButton';
import { geogamesBlue } from '../../theme';
import { AppDispatch } from '../../store/store';
import {
  authentificationStore,
  signIn
} from '../../store/slices/authentificationSlice';

const PageTitle = styled(Typography)(() => ({
  fontSize: '1.8rem'
}));

const PageSubtitle = styled(Typography)(() => ({
  paddingBottom: 10
}));

const SignIn = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();

  const [showPassword, setShowPassword] = React.useState(false);
  const { token } = useSelector(authentificationStore);

  const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = data.get('email') as string;
    const password = data.get('password') as string;
    dispatch(signIn({ email: email, password: password }));
  };

  const handleGoogleSignIn = () => {
    console.log('Connexion avec Google');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  useEffect(() => {
    if (token !== '') {
      // Store identity in local storage
      localStorage.setItem('authToken', token);
      // Redirect to Geogames home page
      navigate('/home');
    }
  }, [token]);

  return (
    <Box
      component="form"
      onSubmit={handleSignIn}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        maxWidth: 400,
        margin: '0 auto'
      }}
    >
      <PageTitle variant="h1" sx={{ paddingTop: 0 }}>
        Bienvenue sur Geogames !
      </PageTitle>
      <PageSubtitle variant="h2">
        Explore le monde, un quiz à la fois
      </PageSubtitle>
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
      <Typography variant="body2" alignSelf="center">
        <RouterLink
          to="/reset-password"
          style={{
            color: geogamesBlue
          }}
        >
          Mot de passe oublié ?{' '}
        </RouterLink>
      </Typography>
      <PrimaryButton type="submit" variant="contained" fullWidth size="large">
        Se connecter
      </PrimaryButton>
      <SecondaryButton
        onClick={handleGoogleSignIn}
        variant="outlined"
        fullWidth
        size="medium"
        sx={{ borderRadius: 1, boxShadow: theme.shadows[1] }}
      >
        <Google />
        Connexion avec Google
      </SecondaryButton>
      <Typography variant="body2">
        Vous n&apos;avez pas de compte ?{' '}
        <RouterLink
          to="/sign-up"
          style={{
            color: geogamesBlue,
            fontWeight: 'bold'
          }}
        >
          Créez en un !
        </RouterLink>
      </Typography>
    </Box>
  );
};
export default SignIn;
