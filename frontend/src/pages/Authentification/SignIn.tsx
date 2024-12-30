import React from 'react';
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
import PrimaryButton from '../../components/button/PrimaryButton';
import SecondaryButton from '../../components/button/SecondaryButton';
import { geogamesBlue } from '../../theme';

const PageTitle = styled(Typography)(() => ({
  fontSize: '1.8rem'
}));

const PageSubtitle = styled(Typography)(() => ({
  paddingBottom: 10
}));

const SignIn = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = data.get('email') as string;
    const password = data.get('password') as string;
    const apiUrl = process.env.API_GEOGAMES_URL || 'http://localhost:5000';
    try {
      const response = await fetch(`${apiUrl}/auth/sign-in`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Erreur de connexion');
      }

      const responseData = await response.json();
      console.log('Connexion réussie:', responseData);

      // Store token in local storage
      localStorage.setItem('authToken', responseData.token);

      // Redirect to Geogames home page
      navigate('/home');
    } catch (error: any) {
      setErrorMessage(error.message);
    }
  };

  const handleGoogleSignIn = () => {
    console.log('Connexion avec Google');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };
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
