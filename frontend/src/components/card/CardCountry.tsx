import React from 'react';
import {
  Box,
  Card,
  CardActions,
  CardContent,
  styled,
  Theme,
  Tooltip,
  tooltipClasses,
  TooltipProps,
  Typography
} from '@mui/material';
import SecondaryButton from '../button/SecondaryButton';
import { earthIcon } from '../../assets/_export';

interface ICardCountryProps {
  idCountry: string;
  countryName: string;
  quizMastered: number;
  totalQuizzes: number;
  picture: string;
  handleClick?: () => void;
}

//#region Styled components
const CountryTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '1rem',
  paddingTop: 10,
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 2,
  lineClamp: 2
}));

const CardSubtitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '0.8rem',
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 1,
  lineClamp: 1
}));

const CardCountryContent = styled(CardContent)(
  ({ theme }: { theme: Theme }) => ({
    backgroundImage: theme.palette.card.gradient,
    opacity: 0.9,
    width: '100%',
    height: '100%',
    padding: 10,

    display: 'flex',
    flexDirection: 'column'
  })
);

const CountryCard = styled(Card)(({ theme }: { theme: Theme }) => ({
  boxShadow: theme.shadows[3],
  width: 225,
  height: 325,
  [theme.breakpoints.down('xs')]: {
    width: 300,
    height: 300
  }
}));

const CountryIcon = styled('img')(() => ({
  width: '100%',
  height: '95%',
  objectFit: 'contain'
}));

const BoxIcon = styled(Box)(({ theme }: { theme: Theme }) => ({
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  maxHeight: 100,
  width: '100%',
  borderRadius: 20,
  backgroundColor: theme.palette.background.default,
  boxShadow: theme.shadows[1]
}));

const BoxDetail = styled(Box)(() => ({
  flex: 2,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center'
}));

const CardCountryActions = styled(CardActions)(() => ({
  display: 'flex',
  justifyContent: 'flex-end',
  padding: 0
}));

const LightTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.white,
    color: 'rgba(0, 0, 0, 0.87)',
    boxShadow: theme.shadows[1],
    fontSize: 11
  }
}));
//#endregion

const CardCountry = ({
  idCountry,
  countryName,
  quizMastered,
  totalQuizzes,
  picture,
  handleClick
}: ICardCountryProps) => {
  const card = (
    <CardCountryContent>
      <BoxIcon>
        <CountryIcon src={earthIcon} alt="country_icon" />
      </BoxIcon>
      <BoxDetail>
        <LightTooltip disableFocusListener disableTouchListener title="France">
          <CountryTitle variant="h3">France</CountryTitle>
        </LightTooltip>
      </BoxDetail>
      <BoxDetail>
        <CardSubtitle variant="h3" sx={{ paddingBottom: 1 }}>
          6/6 quiz réussis
        </CardSubtitle>
      </BoxDetail>

      <CardCountryActions>
        <SecondaryButton onClick={handleClick} size="small">
          Voir les quiz
        </SecondaryButton>
      </CardCountryActions>
    </CardCountryContent>
  );

  return (
    <Box>
      <CountryCard>{card}</CountryCard>
    </Box>
  );
};
export default CardCountry;
