import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Divider,
  styled,
  Theme,
  Typography
} from '@mui/material';
import { useSelector } from 'react-redux';
import PlayerIcon from '../PlayerIcon';
import { userStore } from '../../store/slices/userSlice';
import { avatarBackground } from '../../theme';
import CountryFlag from '../CountryFlag';

interface ICardProfileProps {}

const ProfileSubtitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  letterSpacing: 1,
  flex: 1,
  paddingBlock: 0,
  [theme.breakpoints.down('xs')]: {
    fontSize: '0.8rem'
  }
}));

const ProfileStats = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  letterSpacing: 1,
  paddingBlock: 0,
  fontSize: '0.9rem',
  [theme.breakpoints.down('xs')]: {
    fontSize: '0.8rem'
  }
}));

const ProfileCardContent = styled(CardContent)(
  ({ theme }: { theme: Theme }) => ({
    backgroundImage: theme.palette.card.gradient,
    minWidth: 275,
    height: 232,
    padding: 30,
    display: 'flex',
    flexDirection: 'row'
  })
);

const CardLeftSection = styled(Box)(() => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column'
}));

const CardRightSection = styled(Box)(() => ({
  padding: 15,
  borderRadius: 20,
  flex: 2,
  display: 'flex',
  flexDirection: 'column'
}));

const CardMiddleSection = styled(Box)(() => ({
  flex: 3,
  alignItems: 'center',
  display: 'flex',
  flexDirection: 'row'
}));

const UsernameSection = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start'
}));

const ProfileCard = styled(Card)(({ theme }: { theme: Theme }) => ({
  boxShadow: theme.shadows[3]
}));

// eslint-disable-next-line no-empty-pattern
const CardProfile = ({}: ICardProfileProps) => {
  const { user } = useSelector(userStore);

  const card = (
    <ProfileCardContent>
      <CardLeftSection>
        <PlayerIcon
          playerName={user?.username ?? ''}
          color={user?.avatarColor ?? avatarBackground}
          size="large"
        />
      </CardLeftSection>
      <CardMiddleSection>
        <CountryFlag countryName={user?.country ?? ''} />
        <UsernameSection>
          <ProfileSubtitle variant="h1">{user?.username ?? ''}</ProfileSubtitle>
          {user?.registrationDate && (
            <ProfileSubtitle variant="caption">
              Membre depuis le{' '}
              {new Date(user.registrationDate).toLocaleDateString('fr-FR')}
            </ProfileSubtitle>
          )}
        </UsernameSection>
      </CardMiddleSection>
      <CardRightSection>
        <ProfileStats>Joués</ProfileStats>
        <ProfileStats sx={{}}>
          <strong>1765</strong> parties (<strong>109</strong> quiz)
        </ProfileStats>
        <Divider sx={{ marginBlock: 0.5 }} />
        <ProfileStats>Quiz créés</ProfileStats>
        <ProfileStats>
          <strong>5</strong>
        </ProfileStats>
        <Divider sx={{ marginBlock: 0.5 }} />
        <ProfileStats>Conquête du monde</ProfileStats>
        <ProfileStats>
          <strong>78% (205/278)</strong>
        </ProfileStats>
      </CardRightSection>
    </ProfileCardContent>
  );

  return (
    <Box>
      <ProfileCard>{card}</ProfileCard>
    </Box>
  );
};
export default CardProfile;
