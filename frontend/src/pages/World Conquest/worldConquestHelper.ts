import {
  IContinentDetailedMapping,
  IContinentMapping,
  IContinentConquest,
  IContinentSummaryConquest
} from '../../types/worldConquest';

export const enrichContinentsMapping = (
  mapping: IContinentMapping[],
  summary: IContinentSummaryConquest[]
): IContinentMapping[] => {
  return mapping.map(continent => {
    const matchingSummary = summary.find(
      summaryItem => summaryItem.continentName === continent.continentName
    );
    return {
      ...continent,
      countriesMastered: matchingSummary?.countriesMastered || 0
    };
  });
};

export const enrichContinentMapping = (
  base: IContinentDetailedMapping,
  updatedData: IContinentConquest | null
): IContinentDetailedMapping => {
  if (!updatedData) return base;

  return {
    ...base,
    countriesMastered: updatedData.countriesMastered || 0,
    countries: base.countries.map(country => {
      const matchingCountry = updatedData.countries.find(
        updatedCountry => updatedCountry.countryName === country.countryName
      );

      return {
        ...country,
        quizzesMastered: matchingCountry?.quizzesMastered || 0,
        totalQuizzes: matchingCountry?.totalQuizzes || 0
      };
    })
  };
};
