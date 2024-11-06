import React from 'react';
import {
  Box,
  Card,
  CardContent,
  styled,
  Theme,
  Typography
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { europeBlue } from '../../theme';
import { europeBanner } from '../../assets/_export';
import { totalCountriesNumber } from '../../utils/constants';
import ProgressBar from '../bars/ProgressBar';

interface ICardContinentProps {
  continentName: string;
  countriesMasteredNumber: number;
  countriesNumber: number;
}

const ContinentTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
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

const ContinentSubtitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  letterSpacing: 1,
  flex: 1,
  paddingBlock: 0,
  [theme.breakpoints.down('xs')]: {
    fontSize: '0.8rem'
  }
}));

const ContinentCardContent = styled(CardContent)(() => ({
  position: 'relative',
  minWidth: 275,
  height: 275,
  padding: 30,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',

  // Background image
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: `url(${europeBanner})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    zIndex: 1
  },

  // Background color, overrides image but not content
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: europeBlue,
    zIndex: 2
  },

  // Content of the card on the foreground
  '& > *': {
    position: 'relative',
    zIndex: 3
  }
}));

const CardTopSection = styled(Box)(() => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'row'
}));

const CardBottomSection = styled(Box)(() => ({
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

const ContinentCard = styled(Card)(({ theme }: { theme: Theme }) => ({
  boxShadow: theme.shadows[3]
}));

const CardContinent = ({
  continentName,
  countriesMasteredNumber,
  countriesNumber
}: ICardContinentProps) => {
  const navigate = useNavigate();
  const handleContinentclick = () => {
    navigate('/conquete-du-monde');
  };

  const progressionPercentage = () => {
    return parseFloat(
      ((countriesMasteredNumber * 100) / totalCountriesNumber).toFixed(1)
    );
  };

  const card = (
    <ContinentCardContent>
      <CardTopSection>
        <ContinentTitle variant="h1">{continentName}</ContinentTitle>
      </CardTopSection>
      <CardBottomSection>
        <CardProgressionSection>
          <ContinentSubtitle variant="h2">
            Vous maitrisez {countriesMasteredNumber.toString()}/
            {countriesNumber.toString()} pays
          </ContinentSubtitle>
          <ContinentSubtitle>
            {progressionPercentage().toString()}% du continent
          </ContinentSubtitle>
          <ProgressBar progressValue={progressionPercentage()} />
        </CardProgressionSection>
      </CardBottomSection>
    </ContinentCardContent>
  );

  return (
    <Box>
      <ContinentCard>{card}</ContinentCard>
    </Box>
  );
};
export default CardContinent;
