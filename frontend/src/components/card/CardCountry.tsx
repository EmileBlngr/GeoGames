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

interface ICardCountryProps {
  idCountry: string;
  countryName: string;
  quizMastered: number;
  totalQuizzes: number;
  picture: string;
  flag: string;
  handleClick?: () => void;
}

//#region Styled components
const CountryTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  flex: 4,
  color: theme.palette.text.secondary,
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 2,
  lineClamp: 2,
  letterSpacing: 1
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
  width: 300,
  height: 325,
  [theme.breakpoints.down('xs')]: {
    width: 300,
    height: 300
  }
}));

const FlagIcon = styled('img')(() => ({
  objectFit: 'contain',
  width: 30,
  maxHeight: 30
}));

const CountryIcon = styled('img')(() => ({
  width: '100%',
  height: '100%',
  borderRadius: 20,
  objectFit: 'cover'
}));

const BoxIcon = styled(Box)(({ theme }: { theme: Theme }) => ({
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: 120,
  width: '100%',
  borderRadius: 20,
  backgroundColor: theme.palette.background.default,
  boxShadow: theme.shadows[1]
}));

const BoxFlagIcon = styled(Box)(() => ({
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: 20
}));

const BoxHeader = styled(Box)(() => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center'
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
  flag,
  handleClick
}: ICardCountryProps) => {
  const card = (
    <CardCountryContent>
      <BoxHeader>
        <BoxFlagIcon>
          <FlagIcon src={flag} alt="flag_icon" />
        </BoxFlagIcon>

        <LightTooltip disableFocusListener disableTouchListener title="France">
          <CountryTitle variant="h1">{countryName}</CountryTitle>
        </LightTooltip>
      </BoxHeader>
      <BoxIcon>
        <CountryIcon src={picture} alt="country_icon" />
      </BoxIcon>
      <BoxDetail>
        <CardSubtitle variant="h3" sx={{ paddingBottom: 1 }}>
          {quizMastered}/{totalQuizzes} quiz réussis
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
