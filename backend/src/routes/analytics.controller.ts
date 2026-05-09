import { Request, Response, NextFunction } from 'express';
import { AnalyticsService } from '../services/analytics.service';
import { PersonalityService } from '../services/personality.service';
import { TimeRange } from '../models/ListeningStats.model';
import { AuthRequest } from '../middleware/authMiddleware';

export class AnalyticsController {
  
  static getDashboardData = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const timeRange = (req.query.timeRange as TimeRange) || 'medium_term';
      
      // 1. Get stats
      const stats = await AnalyticsService.getLatestStats(req.user!._id, timeRange);
      
      // 2. Generate/Get Personality
      const personality = await PersonalityService.generatePersonality(stats._id);

      res.success({
        stats,
        personality
      });
    } catch (error) {
      next(error);
    }
  };

  static refreshData = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const timeRange = (req.query.timeRange as TimeRange) || 'medium_term';
      const stats = await AnalyticsService.generateListeningStats(req.user!._id, timeRange);
      const personality = await PersonalityService.generatePersonality(stats._id);
      
      res.success({
        stats,
        personality
      }, 'Data refreshed successfully');
    } catch (error) {
      next(error);
    }
  };
}
