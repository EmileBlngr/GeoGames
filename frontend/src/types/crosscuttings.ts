/* eslint-disable no-unused-vars */
import { QuizTagEnum } from './quiz';

export const quizTagColorMap: { [key in QuizTagEnum]: string } = {
  [QuizTagEnum.Geography]: 'rgba(76, 175, 80, 0.7)', // Vert pour la géographie
  [QuizTagEnum.History]: 'rgba(255, 193, 7, 0.7)', // Jaune pour l'histoire
  [QuizTagEnum.Science]: 'rgba(33, 150, 243, 0.7)', // Bleu pour les sciences
  [QuizTagEnum.Culture]: 'rgba(233, 30, 99, 0.7)', // Rose pour la culture
  [QuizTagEnum.Politics]: 'rgba(156, 39, 176, 0.7)', // Violet pour la politique
  [QuizTagEnum.Economy]: 'rgba(255, 152, 0, 0.7)', // Orange pour l'économie
  [QuizTagEnum.Environment]: 'rgba(76, 175, 80, 0.7)', // Vert pour l'environnement
  [QuizTagEnum.Arts]: 'rgba(103, 58, 183, 0.7)', // Violet profond pour les arts
  [QuizTagEnum.Technology]: 'rgba(0, 188, 212, 0.7)', // Cyan pour la technologie
  [QuizTagEnum.Other]: 'rgba(158, 158, 158, 0.7)' // Gris pour les autres
};
/* eslint-enable no-unused-vars */

export type SelectOption = {
  value: string | number;
  label: string;
};
