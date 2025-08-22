import { Express, Router, Request, Response } from 'express';
import { QuizService } from '../../services/quizService';
import authMiddleware from '../../config/middlewares/authMiddleware';
import { AuthenticatedRequest } from '../../models/AuthenticatedRequest';

const quizRouter = Router();
const quizService = new QuizService();

quizRouter.get('/recently-played/:idUser/:limit', authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  const { idUser, limit } = req.params;
  const limitNumber = parseInt(limit as string, 10);
  try {
    // const { quizzes } = await quizService.getRecentlyPlayedQuizzes(idUser, limitNumber);
    // res.status(200).json({ quizzes });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

quizRouter.get('/most-popular/:idUser/:limit', authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  const { idUser, limit } = req.params;
  const limitNumber = parseInt(limit as string, 10);

  try {
    const quizzes = await quizService.getMostPopularQuizzes(idUser, limitNumber);
    res.status(200).json({ quizzes });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default quizRouter;

