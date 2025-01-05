import React from 'react';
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
import PrimaryButton from '../../components/button/PrimaryButton';
import { geogamesBlue } from '../../theme';

const PageTitle = styled(Typography)(() => ({
  fontSize: '1.8rem'
}));

const PageSubtitle = styled(Typography)(() => ({
  paddingBottom: 10
}));

const SignUp = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  const navigate = useNavigate();

  const handleSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
    // event.preventDefault();
    // const data = new FormData(event.currentTarget);
    // const email = data.get('email') as string;
    // const password = data.get('password') as string;
    // dispatch(signIn({ email: email, password: password }));
    navigate('/profile-creation');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };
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
        name="pseudo"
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
