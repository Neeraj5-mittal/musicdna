import { Router } from 'express';
import { PersonalityController } from './personality.controller';
import { requireAuth } from '../middleware/authMiddleware';

const router = Router();

router.use(requireAuth);
router.get('/me', PersonalityController.getMyPersonality);

export default router;
