import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware';

const router = Router();

router.post('/match', requireAuth, (req, res) => {
    res.success({ matchScore: 85, compatibilityAura: 'Neon Synth' });
});

export default router;
