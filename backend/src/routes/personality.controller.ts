import { Request, Response, NextFunction } from 'express';
import { PersonalityResult } from '../models/PersonalityResult.model';
import { AuthRequest } from '../middleware/authMiddleware';
import { AppError } from '../middleware/errorHandler';

export class PersonalityController {
  
  static getMyPersonality = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const timeRange = req.query.timeRange || 'medium_term';
      const personality = await PersonalityResult.findOne({ userId: req.user!._id, timeRange });
      
      if (!personality) {
        throw new AppError('Personality result not found. Please analyze your data first.', 404);
      }
      
      res.success({ personality });
    } catch (error) {
      next(error);
    }
  };
}
