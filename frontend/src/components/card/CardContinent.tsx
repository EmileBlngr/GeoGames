import React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  styled,
  Theme,
  Typography
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../bars/ProgressBar';
import { IContinentMapping } from '../../types/geography';

const ContinentTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  letterSpacing: 2,
  flex: 1,
  WebkitTextStrokeWidth: 0.5,
  WebkitTextStrokeColor: 'black',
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
  lineHeight: 2,
  flex: 1,
  paddingBlock: 0,
  fontWeight: 900,
  [theme.breakpoints.down('xs')]: {
    fontSize: '0.8rem'
  }
}));

const ContinentCardContent = styled(CardContent)<{
  picture: string;
  layerColor: string;
}>(({ picture, layerColor }) => ({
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
    backgroundImage: `url(${picture})`,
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
    backgroundColor: layerColor,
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

const ClickableBox = styled(Box)(() => ({
  '&:hover': {
    cursor: 'pointer',
    opacity: '0.9'
  }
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
  alignItems: 'center',
  WebkitTextStrokeWidth: 0.5,
  WebkitTextStrokeColor: 'black'
}));

const ContinentCard = styled(Card)(({ theme }: { theme: Theme }) => ({
  boxShadow: theme.shadows[3],
  marginBottom: 35
}));

const CardContinent = ({
  continentName,
  countriesMastered,
  totalCountries,
  picture,
  layerColor,
  navigation
}: IContinentMapping) => {
  const navigate = useNavigate();

  const handleContinentclick = () => {
    navigate(`/conquete-du-monde${navigation}`);
  };

  const progressionPercentage = () => {
    return parseFloat(((countriesMastered * 100) / totalCountries).toFixed(1));
  };

  const card = (
    <ContinentCardContent picture={picture} layerColor={layerColor}>
      <CardTopSection>
        <ContinentTitle variant="h1">{continentName}</ContinentTitle>
      </CardTopSection>
      <CardBottomSection>
        <CardProgressionSection>
          <ContinentSubtitle variant="h2">
            Vous maitrisez {countriesMastered.toString()}/
            {totalCountries.toString()} pays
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
    <ClickableBox onClick={handleContinentclick}>
      <ContinentCard>{card}</ContinentCard>
    </ClickableBox>
  );
};
export default CardContinent;
