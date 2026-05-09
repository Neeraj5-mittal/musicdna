import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware';

const router = Router();

// Stub for proxying specific Spotify API calls if needed by frontend
router.get('/now-playing', requireAuth, (req, res) => {
    res.success({ is_playing: false });
});

export default router;
