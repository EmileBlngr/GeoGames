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
import EditIcon from '@mui/icons-material/Edit';
import { useNavigate } from 'react-router-dom';
import PlayerIcon from '../PlayerIcon';
import { avatarBackground } from '../../theme';
import CountryFlag from '../CountryFlag';
import { IUserProfile } from '../../types/user';
import { totalCountriesNumber } from '../../utils/constants';
import SecondaryButton from '../button/SecondaryButton';

type CardProfileProps = {
  user: IUserProfile | null;
};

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
  [theme.breakpoints.down('lg')]: {
    fontSize: '0.8rem'
  }
}));

const ProfileEditText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  paddingRight: 0,
  [theme.breakpoints.down('lg')]: {
    fontSize: '0.8rem'
  },
  [theme.breakpoints.down('md')]: {
    fontSize: '0.7rem'
  }
}));

const ProfileCardContent = styled(CardContent)(
  ({ theme }: { theme: Theme }) => ({
    backgroundImage: theme.palette.card.gradient,
    minWidth: 275,
    height: 232,
    padding: 30,
    display: 'flex',
    flexDirection: 'row',
    [theme.breakpoints.down('md')]: {
      height: 275
    },
    [theme.breakpoints.down('sm')]: {
      height: 400,
      flexDirection: 'column'
    },
    [theme.breakpoints.down('xs')]: {
      height: 400
    }
  })
);

const CardLeftSection = styled(Box)(({ theme }: { theme: Theme }) => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  [theme.breakpoints.down('md')]: {
    alignItems: 'center'
  }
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

const CardProfile = ({ user }: CardProfileProps) => {
  const navigate = useNavigate();

  const progressionPercentage = () => {
    if (!user) return 0;
    return parseFloat(
      ((user.countriesMastered * 100) / totalCountriesNumber).toFixed(1)
    );
  };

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
          <SecondaryButton
            sx={theme => ({ boxShadow: theme.shadows[0] })}
            size="small"
            onClick={() => navigate('/edit-profile')}
          >
            <EditIcon fontSize="small" sx={{ mr: 1 }} />
            <ProfileEditText variant="button">Éditer le profil</ProfileEditText>
          </SecondaryButton>
        </UsernameSection>
      </CardMiddleSection>
      <CardRightSection>
        <ProfileStats>Joués</ProfileStats>
        <ProfileStats sx={{}}>
          <strong>{user?.quizzesPlayedCount}</strong> parties (
          <strong>{user?.distinctQuizzesPlayed}</strong> quiz)
        </ProfileStats>
        <Divider sx={{ marginBlock: 0.5 }} />
        <ProfileStats>Quiz créés</ProfileStats>
        <ProfileStats>
          <strong>{user?.quizzesCreatedCount}</strong>
        </ProfileStats>
        <Divider sx={{ marginBlock: 0.5 }} />
        <ProfileStats>Conquête du monde</ProfileStats>
        <ProfileStats>
          <strong>
            {progressionPercentage().toString()}% ({user?.countriesMastered}/
            {totalCountriesNumber})
          </strong>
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
