import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, styled, TextField, Typography } from '@mui/material';
import PrimaryButton from '../../components/button/PrimaryButton';
import PlayerIcon from '../../components/PlayerIcon';
import { geogamesBlue } from '../../theme';

const PageTitle = styled(Typography)(() => ({
  fontSize: '1.8rem'
}));

const PageSubtitle = styled(Typography)(() => ({
  paddingBottom: 10
}));

const ProfileCreation = () => {
  const navigate = useNavigate();

  const handleContinue = async (event: React.FormEvent<HTMLFormElement>) => {
    // event.preventDefault();
    // const data = new FormData(event.currentTarget);
    // const email = data.get('email') as string;
    // const password = data.get('password') as string;
    // dispatch(signIn({ email: email, password: password }));
    navigate('/home');
  };

  return (
    <Box
      component="form"
      onSubmit={handleContinue}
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
        Bienvenue John !
      </PageTitle>
      <PageSubtitle variant="h2">
        Pour commencer, complétez votre profil. (optionnel)
      </PageSubtitle>
      <PlayerIcon playerName="John" color="red" />
      <TextField
        label="Couleur de l'avatar"
        name="avatarColor"
        type="color"
        variant="outlined"
        fullWidth
        required
        defaultValue={geogamesBlue}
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
        label="Pays"
        name="country"
        type="text"
        variant="outlined"
        fullWidth
        slotProps={{
          input: {
            style: { color: '#000' }
          },
          inputLabel: {
            style: { color: '#000' }
          }
        }}
      />
      <PrimaryButton type="submit" variant="contained" fullWidth size="large">
        Continuer
      </PrimaryButton>
    </Box>
  );
};
export default ProfileCreation;
