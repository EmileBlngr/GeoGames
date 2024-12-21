import React from 'react';
import { useParams, useLocation } from 'react-router-dom';

const Country = () => {
  const { continent, country } = useParams();
  const location = useLocation();

  const countryData = location.state?.country;

  return (
    <div>
      <h1>Page du Pays</h1>
      <p>Continent : {continent}</p>
      <p>Pays : {country}</p>
      {countryData && (
        <div>
          <h2>Détails du Pays</h2>
          <pre>{JSON.stringify(countryData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default Country;
