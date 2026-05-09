import { Router } from 'express';
import { AnalyticsController } from './analytics.controller';
import { requireAuth } from '../middleware/authMiddleware';

const router = Router();

router.use(requireAuth);
router.get('/dashboard', AnalyticsController.getDashboardData);
router.post('/refresh', AnalyticsController.refreshData);

export default router;
