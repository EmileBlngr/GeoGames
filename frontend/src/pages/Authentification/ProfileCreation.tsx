import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, styled, TextField, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import PrimaryButton from '../../components/button/PrimaryButton';
import PlayerIcon from '../../components/PlayerIcon';
import { geogamesBlue } from '../../theme';
import { AppDispatch } from '../../store/store';
import { completeProfile, userStore } from '../../store/slices/userSlice';

const PageTitle = styled(Typography)(() => ({
  fontSize: '1.8rem'
}));

const PageSubtitle = styled(Typography)(() => ({
  paddingBottom: 10
}));

const ProfileCreation = () => {
  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();

  const { user } = useSelector(userStore);
  const [avatarColor, setAvatarColor] = useState<string>(geogamesBlue);

  const handleContinue = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const country = data.get('country') as string;
    dispatch(completeProfile({ avatarColor, country }));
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
        Bienvenue {user?.username} !
      </PageTitle>
      <PageSubtitle variant="h2">
        Pour commencer, veuillez compléter votre profil.
      </PageSubtitle>
      <PlayerIcon
        playerName={user?.username || 'Joueur'}
        color={avatarColor}
        size="large"
      />
      <TextField
        label="Couleur de l'avatar"
        name="avatarColor"
        type="color"
        variant="outlined"
        fullWidth
        required
        value={avatarColor}
        onChange={e => setAvatarColor(e.target.value)}
        slotProps={{
          input: {
            style: { cursor: 'pointer' }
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
