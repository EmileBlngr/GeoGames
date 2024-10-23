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
import SecondaryButton from '../button/SecondaryButton';
import { earthIcon } from '../../assets/_export';
import { totalCountriesNumber } from '../../utils/constants';

interface CardCDMProps {
  countriesMasteredNumber: number;
}

const CDMTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '1.75rem',
  letterSpacing: 2,
  flex: 1
}));

const CDMSubtitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  letterSpacing: 1,
  flex: 1,
  paddingBlock: 0
}));

const CDMCardContent = styled(CardContent)(({ theme }: { theme: Theme }) => ({
  backgroundImage: theme.palette.card.gradient,
  minWidth: 275,
  height: 200,
  padding: 30,
  display: 'flex',
  flexDirection: 'row'
}));

const CDMCardLeftSection = styled(Box)(() => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column'
}));

const CDMCardRightSection = styled(Box)(() => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end'
}));

const CDMCardProgressionSection = styled(Box)(() => ({
  flex: 1,
  paddingTop: 10,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end'
}));

const CDMCard = styled(Card)(({ theme }: { theme: Theme }) => ({
  boxShadow: theme.shadows[3]
}));

const CDMEarthIcon = styled('img')(({ theme }: { theme: Theme }) => ({
  flex: 1,
  borderRadius: 60,
  boxShadow: theme.shadows[2],
  width: 70,
  height: 70
}));

const CardCDM = ({ countriesMasteredNumber }: CardCDMProps) => {
  const progressionPercentage = () => {
    return parseFloat(
      ((countriesMasteredNumber * 100) / totalCountriesNumber).toFixed(1)
    );
  };

  const card = (
    <CDMCardContent>
      <CDMCardLeftSection>
        <CDMTitle variant="h1">Conquête du monde !</CDMTitle>
        <CardActions>
          <SecondaryButton size="large">C&apos;est parti !</SecondaryButton>
        </CardActions>
      </CDMCardLeftSection>
      <CDMCardRightSection>
        <CDMEarthIcon src={earthIcon} alt="earth_icon" />
        <CDMCardProgressionSection>
          <CDMSubtitle variant="h2">
            Vous maitrisez {countriesMasteredNumber.toString()} pays
          </CDMSubtitle>
          <CDMSubtitle>
            {progressionPercentage().toString()}% du monde
          </CDMSubtitle>
        </CDMCardProgressionSection>
      </CDMCardRightSection>
    </CDMCardContent>
  );

  return (
    <Box>
      {/* <Card sx={{ boxShadow: '2px 2px 6px 2px' }}>{card}</Card> */}{' '}
      <CDMCard>{card}</CDMCard>
    </Box>
  );
};
export default CardCDM;
