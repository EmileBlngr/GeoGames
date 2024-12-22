import React from 'react';
import { Box } from '@mui/material';
import BannerCountry from '../../components/banner/BannerCountry';
// import CardQuiz from '../../components/card/CardQuiz';
// import { useParams, useLocation } from 'react-router-dom';

// const BoxQuizList = styled(Box)(() => ({
//   display: 'flex',
//   flexDirection: 'row',
//   flexWrap: 'wrap',
//   gap: 30,
//   paddingBottom: 30,
//   justifyContent: 'center'
// }));

const Country = () => {
  //   const { continent, country } = useParams();
  //   const location = useLocation();

  //   const countryName = location.state?.country;

  return (
    <Box sx={{ paddingBottom: 10 }}>
      <BannerCountry
        countryName=""
        quizzesMastered={0}
        totalQuizzes={0}
        picture=""
        layerColor=""
      />
      {/* <BoxQuizList>
        {quizzes.map(quiz => {
          return <CardQuiz />;
        })}
      </BoxQuizList> */}
    </Box>
  );
};

export default Country;
