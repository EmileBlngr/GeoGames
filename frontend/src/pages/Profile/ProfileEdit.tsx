import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Autocomplete,
  Box,
  styled,
  TextField,
  Theme,
  Typography,
  useTheme
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import LogoutIcon from '@mui/icons-material/Logout';
import PrimaryButton from '../../components/button/PrimaryButton';
import PlayerIcon from '../../components/PlayerIcon';
import { geogamesBlue } from '../../theme';
import { AppDispatch } from '../../store/store';
import { completeProfile, userStore } from '../../store/slices/userSlice';
import { countriesWithCode, CountryType } from '../../utils/countries';
import { logout } from '../../store/slices/authentificationSlice';
import SecondaryButton from '../../components/button/SecondaryButton';

const PageTitle = styled(Typography)(() => ({
  fontSize: '1.8rem'
}));

const PageSubtitle = styled(Typography)(() => ({
  paddingBottom: 10
}));

const ProfileEdit = () => {
  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();
  const theme: Theme = useTheme();

  const { user } = useSelector(userStore);
  const isSignUp: boolean = !user?.username;
  const [avatarColor, setAvatarColor] = useState<string>(
    !isSignUp && user?.avatarColor ? user?.avatarColor : geogamesBlue
  );

  const [country, setCountry] = useState<CountryType | null>(
    !isSignUp
      ? (countriesWithCode.find(c => c.label === user?.country) ?? null)
      : null
  );

  const [usernameError, setUsernameError] = useState(false);
  const [username, setUsername] = useState(
    !isSignUp && user?.username ? user?.username : ''
  );

  const handleContinue = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!country || !country.label) {
      alert('Veuillez sélectionner un pays avant de continuer.');
      return;
    }
    await dispatch(
      completeProfile({ avatarColor, country: country.label, username })
    );
    navigate('/home');
  };

  const usernameErrorMessage: string =
    'Le pseudo doit contenir entre 2 et 20 caractères, avec au moins une lettre. Seules les lettres, chiffres, tirets et underscores sont autorisés.';

  const isUsernameValid = (usernameInput: string) => {
    // Validation : Username must contain 2-20 characters including at least one letter.
    // Allowed characters: letters (a-z, A-Z), numbers (0-9), dashes (-), underscores (_).
    // No spaces allowed.
    const usernameRegex = /^(?=.*[a-zA-Z])[a-zA-Z0-9_-]{2,20}$/;
    if (usernameRegex.test(usernameInput)) return true;
    else return false;
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const handleUsernameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setUsername(value);

    const isValid = isUsernameValid(value);
    setUsernameError(!isValid);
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
        {isSignUp ? `Dernière étape avant de jouer !` : `Éditer votre profil`}
      </PageTitle>
      <PageSubtitle variant="h2">
        {isSignUp
          ? `Pour commencer, veuillez compléter vos informations.`
          : `Mettez à jour vos informations ici.`}
      </PageSubtitle>
      <PlayerIcon
        playerName={username || user?.username || 'Joueur'}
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
      <Autocomplete
        id="country-select-demo"
        sx={{ width: '100%' }}
        options={countriesWithCode}
        autoHighlight
        getOptionLabel={option => option.label}
        value={country}
        onChange={(event, newValue) => {
          setCountry(newValue);
        }}
        renderOption={(props, option) => {
          const { ...optionProps } = props;
          return (
            <Box
              component="li"
              sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
              {...optionProps}
            >
              <img
                loading="lazy"
                width="20"
                srcSet={`https://flagcdn.com/w40/${option.code.toLowerCase()}.png 2x`}
                src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
                alt=""
              />
              {option.label}
            </Box>
          );
        }}
        renderInput={params => (
          <TextField
            {...params}
            name="country"
            label="Votre pays"
            required
            slotProps={{
              inputLabel: {
                style: { color: '#000' }
              },
              htmlInput: {
                ...params.inputProps,
                autoComplete: 'new-password' // disable autocomplete and autofill
              }
            }}
          />
        )}
      />
      <PrimaryButton type="submit" variant="contained" fullWidth size="large">
        Continuer
      </PrimaryButton>
      <SecondaryButton size="small" onClick={handleLogout}>
        <LogoutIcon fontSize="small" />
        Se déconnecter
      </SecondaryButton>
    </Box>
  );
};
export default ProfileEdit;
