import { Express, Router, Request, Response } from 'express';
import { QuizService } from '../../services/quizService';

const quizRouter = Router();
const quizService = new QuizService();

quizRouter.get('/recently-played', async (req: Request, res: Response) => {
  const { idUser, limit } = req.body;
  try {
    // const { quizzes } = await quizService.getRecentlyPlayedQuizzes(idUser, limit);
    // res.status(201).json({ quizzes });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

quizRouter.get('/most-popular', async (req: Request, res: Response) => {
  const { idUser, limit } = req.body;
  try {
    const { quizzes } = await quizService.getMostPopularQuizzes(idUser, limit);
    res.status(201).json({ quizzes });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default quizRouter;

