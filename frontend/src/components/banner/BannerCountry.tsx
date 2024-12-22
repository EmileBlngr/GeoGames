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
  flex: 9,
  WebkitTextStrokeWidth: 0.5,
  WebkitTextStrokeColor: 'black',
  [theme.breakpoints.up('lg')]: {
    fontSize: '1.75rem'
  },
  [theme.breakpoints.down('xs')]: {
    fontSize: '1.3rem'
  }
}));

const ContinentSubtitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  letterSpacing: 1,
  lineHeight: 2,
  flex: 1,
  paddingBlock: 0,
  fontWeight: 900,
  [theme.breakpoints.up('lg')]: {
    fontSize: '1.4rem'
  },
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

const BoxSmallIcon = styled(Box)(() => ({
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
}));

const FlagIcon = styled('img')(() => ({
  objectFit: 'contain',
  maxHeight: 80
}));

const CardTopSection = styled(Box)(() => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center'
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

interface ICountryProps {
  countryName: string;
  continentName: string;
  quizzesMastered: number;
  totalQuizzes: number;
  picture: string;
  layerColor: string;
  flag?: string;
  handleClick?: () => void;
}

const BannerCountry = ({
  countryName,
  continentName,
  quizzesMastered,
  totalQuizzes,
  picture,
  layerColor,
  flag,
  handleClick
}: ICountryProps) => {
  const progressionPercentage = () => {
    if (!quizzesMastered && !totalQuizzes) return 0;
    return parseFloat(((quizzesMastered * 100) / totalQuizzes).toFixed(1));
  };

  const card = (
    <ContinentCardContent
      picture={picture}
      sx={{ '&::after': { backgroundColor: layerColor } }}
    >
      <CardTopSection>
        {!!flag && (
          <BoxSmallIcon>
            <FlagIcon src={flag} alt="flag_icon" />
          </BoxSmallIcon>
        )}
        <ContinentTitle variant="h1">
          {countryName.toUpperCase()} ({continentName.toUpperCase()})
        </ContinentTitle>
      </CardTopSection>
      <CardBottomSection>
        <CardProgressionSection>
          <ContinentSubtitle variant="h2">
            Vous maitrisez {progressionPercentage().toString()}% du pays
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
export default BannerCountry;
