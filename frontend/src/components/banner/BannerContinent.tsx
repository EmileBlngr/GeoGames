import React from 'react';
import {
  Box,
  Card,
  CardContent,
  styled,
  Theme,
  Typography
} from '@mui/material';
import ProgressBar from '../bars/ProgressBar';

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
    fontSize: '1.4rem'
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
    fontSize: '1.1rem'
  }
}));

const ContinentCardContent = styled(CardContent)<{
  picture: string;
}>(({ picture }) => ({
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

const ClickableBox = styled(Box, {
  shouldForwardProp: prop => prop !== 'isClickable'
})<{ isClickable: boolean }>(({ isClickable }) => ({
  ...(isClickable && {
    '&:hover': {
      cursor: 'pointer',
      opacity: '0.9'
    }
  })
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

interface IContinentProps {
  continentName: string;
  countriesMastered: number;
  totalCountries: number;
  picture: string;
  layerColor: string;
  handleClick?: () => void;
}

const BannerContinent = ({
  continentName,
  countriesMastered,
  totalCountries,
  picture,
  layerColor,
  handleClick
}: IContinentProps) => {
  const progressionPercentage = () => {
    return parseFloat(((countriesMastered * 100) / totalCountries).toFixed(1));
  };

  const card = (
    <ContinentCardContent
      picture={picture}
      sx={{ '&::after': { backgroundColor: layerColor } }}
    >
      <CardTopSection>
        <ContinentTitle variant="h1">
          {continentName.charAt(0).toUpperCase() + continentName.slice(1)}
        </ContinentTitle>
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
    <ClickableBox onClick={handleClick} isClickable={Boolean(handleClick)}>
      <ContinentCard>{card}</ContinentCard>
    </ClickableBox>
  );
};
export default BannerContinent;
