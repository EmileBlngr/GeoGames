import React from 'react';
import {
  Box,
  Card,
  CardActions,
  CardContent,
  Skeleton,
  styled,
  Theme,
  Tooltip,
  tooltipClasses,
  TooltipProps,
  Typography
} from '@mui/material';
import SecondaryButton from '../button/SecondaryButton';
import { emptyBadge, filledBadge } from '../../assets/_export';
import DetailedProgressBar from '../bars/DetailedProgressBar';

interface ICardCountryProps {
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
  paddingLeft: 10,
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
  fontSize: '1rem',
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 1,
  lineClamp: 1
}));

const CardCountryContent = styled(CardContent, {
  shouldForwardProp: prop => prop !== 'isCountryMastered'
})<{ isCountryMastered: boolean }>(({ theme, isCountryMastered }) => ({
  backgroundImage: !isCountryMastered ? theme.palette.card.gradient : 'none',
  backgroundColor: isCountryMastered
    ? theme.palette.success.main
    : 'transparent',
  opacity: 0.9,
  width: '100%',
  height: '100%',
  padding: 10,
  display: 'flex',
  flexDirection: 'column'
}));

const CountryCard = styled(Card)(({ theme }: { theme: Theme }) => ({
  boxShadow: theme.shadows[3],
  justifySelf: 'center',
  width: 300,
  height: 325,
  [theme.breakpoints.down('xs')]: {
    width: 300,
    height: 300
  }
}));

const FlagIcon = styled('img')(() => ({
  objectFit: 'contain',
  maxHeight: 30
}));

const BadgeIcon = styled('img')(() => ({
  objectFit: 'contain',
  maxHeight: 40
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

const BoxSmallIcon = styled(Box)(() => ({
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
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
  justifyContent: 'center',
  alignItems: 'center'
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
  countryName,
  quizMastered,
  totalQuizzes,
  picture,
  flag,
  handleClick
}: ICardCountryProps) => {
  const card = (
    <CardCountryContent
      isCountryMastered={quizMastered === totalQuizzes && !!totalQuizzes}
    >
      <BoxHeader>
        <BoxSmallIcon>
          <FlagIcon src={flag} alt="flag_icon" />
        </BoxSmallIcon>
        <LightTooltip
          disableFocusListener
          disableTouchListener
          title={countryName}
        >
          <CountryTitle variant="h1">{countryName}</CountryTitle>
        </LightTooltip>
        <BoxSmallIcon>
          {totalQuizzes ? (
            <BadgeIcon
              src={quizMastered === totalQuizzes ? filledBadge : emptyBadge}
              alt="badge_icon"
            />
          ) : (
            <Skeleton
              sx={{ width: '80%', height: '2.5rem', marginBottom: 0 }}
            />
          )}
        </BoxSmallIcon>
      </BoxHeader>
      <BoxIcon>
        <CountryIcon src={picture} alt="country_icon" />
      </BoxIcon>
      <BoxDetail>
        {totalQuizzes ? (
          <>
            <CardSubtitle variant="h3" sx={{ paddingBottom: 1 }}>
              {quizMastered}/{totalQuizzes} quiz réussis
            </CardSubtitle>
            <DetailedProgressBar
              progressValue={parseFloat(
                ((quizMastered / totalQuizzes) * 100).toFixed(1)
              )}
            />
          </>
        ) : (
          <>
            <Skeleton
              sx={{ width: '75%', height: '1.5rem', marginBottom: 0 }}
            />
            <Box display="flex" flexDirection="row" width="100%">
              <Skeleton sx={{ flex: 4, height: '2rem' }} />
              <Skeleton sx={{ flex: 1, height: '2rem' }} />
            </Box>
          </>
        )}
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
