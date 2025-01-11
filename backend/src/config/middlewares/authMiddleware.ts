import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JwtPayload } from 'jsonwebtoken';
import { AuthenticatedRequest } from '../../models/AuthenticatedRequest';
import dotenv from 'dotenv';

dotenv.config();

const authMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  // Checks if the token is in the Authorization Header
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    res.status(401).json({ error: 'Veuillez vous connecter' });
    return;
  }

  try {
    // Checks if the token is valid
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'error-key') as JwtPayload;
    req.user = decoded; // Add the decoded user to the request to access it in the controller
    next(); // Continue the request process
  } catch (error: any) {
    if (error.name === 'TokenExpiredError') {
      res.status(401).json({ error: 'Token expired' });
    }
    res.status(401).json({ error: 'Invalid token' });
  }
};

const adminRoute = (req: AuthenticatedRequest, res: Response) => {
  if (!req.user || !req.user.roles.includes('admin')) {
    return res.status(403).json({ error: 'Insufficient permissions' });
  }

  res.status(200).json({ message: 'Admin access granted' });
};

export default authMiddleware;
