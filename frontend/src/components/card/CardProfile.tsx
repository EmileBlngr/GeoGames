import React from 'react';
import {
  Box,
  Card,
  CardContent,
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

const ProfileTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  letterSpacing: 2,
  flex: 1,
  [theme.breakpoints.up('lg')]: {
    fontSize: '1.75rem'
  },
  [theme.breakpoints.down('xs')]: {
    fontSize: '1rem'
  }
}));

const ProfileSubtitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  letterSpacing: 1,
  flex: 1,
  paddingBlock: 0,
  [theme.breakpoints.down('xs')]: {
    fontSize: '0.8rem'
  }
}));

const ProfileCardContent = styled(CardContent)(
  ({ theme }: { theme: Theme }) => ({
    backgroundImage: theme.palette.card.gradient,
    minWidth: 275,
    height: 200,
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
  flex: 2,
  display: 'flex',
  flexDirection: 'column'
}));

const CardMiddleSection = styled(Box)(() => ({
  flex: 3,
  display: 'flex',
  flexDirection: 'row'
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
        <ProfileSubtitle variant="h2">{user?.username ?? ''}</ProfileSubtitle>
      </CardMiddleSection>
      <CardRightSection>
        <ProfileSubtitle variant="h2">Test</ProfileSubtitle>
        <ProfileSubtitle>% du monde</ProfileSubtitle>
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
