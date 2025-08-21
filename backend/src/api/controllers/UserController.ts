import { Express, Router, Request, Response } from 'express';
import { UserService } from '../../services/userService';
import authMiddleware from '../../config/middlewares/authMiddleware';
import { AuthenticatedRequest } from '../../models/AuthenticatedRequest';

const userRouter = Router();
const userService = new UserService();

userRouter.post('/complete-profile', authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  const { avatarColor, country, username } = req.body;
  const userId = req.user?.id;
  try {
    const { user } = await userService.completeProfile(userId, avatarColor, country, username);
    res.status(201).json({ user });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

userRouter.get('/see-profile/:username', authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  const { username } = req.params;
  try {
    const userProfile = await userService.seeProfile(username);
    res.status(200).json({ userProfile });
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
});


export default userRouter;

