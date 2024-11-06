import React from 'react';
import {
  Box,
  Card,
  CardActions,
  CardContent,
  styled,
  Theme,
  Typography
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SecondaryButton from '../button/SecondaryButton';
import { earthIcon } from '../../assets/_export';
import { totalCountriesNumber } from '../../utils/constants';
import ProgressBar from '../bars/ProgressBar';

interface ICardWorldConquestProps {
  countriesMasteredNumber: number;
}

const WorldConquestTitle = styled(Typography)(
  ({ theme }: { theme: Theme }) => ({
    color: theme.palette.text.secondary,
    letterSpacing: 2,
    flex: 1,
    [theme.breakpoints.up('lg')]: {
      fontSize: '1.75rem'
    },
    [theme.breakpoints.down('xs')]: {
      fontSize: '1rem'
    }
  })
);

const WorldConquestSubtitle = styled(Typography)(
  ({ theme }: { theme: Theme }) => ({
    color: theme.palette.text.secondary,
    letterSpacing: 1,
    flex: 1,
    paddingBlock: 0,
    [theme.breakpoints.down('xs')]: {
      fontSize: '0.8rem'
    }
  })
);

const WorldConquestCardContent = styled(CardContent)(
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
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end'
}));

const CardProgressionSection = styled(Box)(() => ({
  flex: 1,
  width: '100%',
  paddingTop: 10,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end'
}));

const WorldConquestCard = styled(Card)(({ theme }: { theme: Theme }) => ({
  boxShadow: theme.shadows[3]
}));

const EarthIcon = styled('img')(({ theme }: { theme: Theme }) => ({
  flex: 1,
  borderRadius: 60,
  boxShadow: theme.shadows[2],
  width: 70,
  height: 70,
  [theme.breakpoints.down('xs')]: {
    flex: 'none',
    height: 50,
    width: 50
  }
}));

const CardWorldConquest = ({
  countriesMasteredNumber
}: ICardWorldConquestProps) => {
  const navigate = useNavigate();
  const handleWorldConquestclick = () => {
    navigate('/conquete-du-monde');
  };

  const progressionPercentage = () => {
    return parseFloat(
      ((countriesMasteredNumber * 100) / totalCountriesNumber).toFixed(1)
    );
  };

  const card = (
    <WorldConquestCardContent>
      <CardLeftSection>
        <WorldConquestTitle variant="h1">
          Conquête du monde !
        </WorldConquestTitle>
        <CardActions>
          <SecondaryButton onClick={handleWorldConquestclick} size="large">
            C&apos;est parti !
          </SecondaryButton>
        </CardActions>
      </CardLeftSection>
      <CardRightSection>
        <EarthIcon src={earthIcon} alt="earth_icon" />
        <CardProgressionSection>
          <WorldConquestSubtitle variant="h2">
            Vous maitrisez {countriesMasteredNumber.toString()} pays
          </WorldConquestSubtitle>
          <WorldConquestSubtitle>
            {progressionPercentage().toString()}% du monde
          </WorldConquestSubtitle>
          <ProgressBar progressValue={progressionPercentage()} />
        </CardProgressionSection>
      </CardRightSection>
    </WorldConquestCardContent>
  );

  return (
    <Box>
      <WorldConquestCard>{card}</WorldConquestCard>
    </Box>
  );
};
export default CardWorldConquest;
