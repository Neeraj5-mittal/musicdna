import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware';

const router = Router();

router.get('/daily', requireAuth, (req, res) => {
    res.success({ insight: 'Your daily insight.' });
});

export default router;
