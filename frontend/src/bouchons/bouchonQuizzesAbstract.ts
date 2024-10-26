// quizListBouchons.ts
import { IQuizAbstract, QuizTagEnum, QuizTypeEnum } from '../types/quiz';

export const bouchonQuizzesAbstract: IQuizAbstract[] = [
  {
    idQuiz: 'c9b1b1e0-9b0f-4bba-8f0c-6f6a7f0e8332',
    title: "Les capitales du monde entier de l'univers de la planète terre",
    image: '',
    author: 'GeoMasterGeoMasterGe oMasterGeoMasterGeoMaster',
    quizType: QuizTypeEnum.Classic,
    playersAmount: 1500000,
    playerRank: 1495993,
    quizTag: QuizTagEnum.Geography
  },
  {
    idQuiz: '92f39a9b-b2d8-4b87-8bb5-7c0345db6fae',
    title: 'États des USA',
    image: '',
    author: 'MapLover',
    quizType: QuizTypeEnum.Marathon,
    playersAmount: 800,
    playerRank: 10,
    quizTag: QuizTagEnum.History
  },
  {
    idQuiz: '5e709b8b-54e8-47de-9a7a-bd735a6c2b7a',
    title: 'Les fleuves de France',
    image: '',
    author: 'RiverExpert',
    quizType: QuizTypeEnum.Classic,
    playersAmount: 500,
    playerRank: 450,
    quizTag: QuizTagEnum.Geography
  },
  {
    idQuiz: '6ed6e8b9-905e-40b1-bce6-3f1bb6c75c9e',
    title: 'Les montagnes du monde',
    image: '',
    author: 'HighClimber',
    quizType: QuizTypeEnum.Marathon,
    playersAmount: 1200,
    playerRank: 2,
    quizTag: QuizTagEnum.Environment
  },
  {
    idQuiz: '14e28b4f-3bdb-4d1c-b334-4d06346937d4',
    title: 'Les déserts de la planète',
    image: '',
    author: 'SandyTraveler',
    quizType: QuizTypeEnum.Classic,
    playersAmount: 600,
    playerRank: 8,
    quizTag: QuizTagEnum.Science
  },
  {
    idQuiz: 'a897b6e4-ace7-4f0b-8823-82b5567b3bdb',
    title: "Les pays d'Amérique du Sud",
    image: '',
    author: 'LatinoGeo',
    quizType: QuizTypeEnum.Marathon,
    playersAmount: 900,
    playerRank: 6,
    quizTag: QuizTagEnum.Technology
  },
  {
    idQuiz: '73478d3f-5dcd-40f4-bfbd-b7c77a7be8ff',
    title: 'Les océans et mers du monde',
    image: '',
    author: 'OceanExplorer',
    quizType: QuizTypeEnum.Classic,
    playersAmount: 1000,
    playerRank: 3,
    quizTag: QuizTagEnum.Geography
  },
  {
    idQuiz: '3e7de038-5a5a-4cf7-bff5-9efb2cdbb3e0',
    title: "Les îles de l'Océan Indien",
    image: '',
    author: 'IslandHopper',
    quizType: QuizTypeEnum.Marathon,
    playersAmount: 300,
    playerRank: 15,
    quizTag: QuizTagEnum.Culture
  },
  {
    idQuiz: '8f17410a-25b4-4697-b4ed-6a70f01556ff',
    title: 'Les volcans actifs',
    image: '',
    author: 'VolcanoHunter',
    quizType: QuizTypeEnum.Classic,
    playersAmount: 1100,
    playerRank: 4,
    quizTag: QuizTagEnum.Science
  },
  {
    idQuiz: 'c89b9021-4abf-4e1c-83c2-1259b1c9f1ad',
    title: "Les pays de l'Afrique",
    image: '',
    author: 'AfricaLover',
    quizType: QuizTypeEnum.Marathon,
    playersAmount: 700,
    playerRank: 7,
    quizTag: QuizTagEnum.Other
  }
];
export default bouchonQuizzesAbstract;
