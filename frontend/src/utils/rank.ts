import { green, blue, orange, red, grey } from '@mui/material/colors';

export const getRankColor = (percentage: number) => {
  if (percentage <= 1) {
    return blue[900]; // Top 1% (bleu foncé pour marquer l'exceptionnel)
  } else if (percentage <= 3) {
    return blue[700]; // Top 3%
  } else if (percentage <= 5) {
    return green[900]; // Top 5%
  } else if (percentage <= 10) {
    return green[700]; // Top 10%
  } else if (percentage <= 20) {
    return green[600]; // Top 20%
  } else if (percentage <= 30) {
    return orange[300]; // Top 30%
  } else if (percentage <= 40) {
    return orange[400]; // Top 40%
  } else if (percentage <= 50) {
    return orange[500]; // Top 50%
  } else if (percentage <= 70) {
    return red[300]; // Entre 50% et 70%
  } else if (percentage <= 90) {
    return red[500]; // Entre 70% et 90%
  } else {
    return grey[400]; // Plus de 90%
  }
};
