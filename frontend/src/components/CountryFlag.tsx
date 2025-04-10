import React from 'react';
import { Box } from '@mui/material';
import { countriesWithCode } from '../utils/countries';

interface CountryFlagProps {
  countryName: string;
  width?: number;
  height?: number;
}

const CountryFlag: React.FC<CountryFlagProps> = ({
  countryName,
  width = 32,
  height = 25
}) => {
  const country = countriesWithCode.find(
    c => c.label.toLowerCase() === countryName.toLowerCase()
  );

  if (!country) return null;

  const flagUrl = `https://flagcdn.com/w80/${country.code.toLowerCase()}.png`;

  return (
    <Box
      component="img"
      src={flagUrl}
      alt={country.label}
      sx={{
        width: width,
        height: height,
        loading: 'lazy',
        borderRadius: '4px',
        mr: 1
      }}
    />
  );
};

export default CountryFlag;
