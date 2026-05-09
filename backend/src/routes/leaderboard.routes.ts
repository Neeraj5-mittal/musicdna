import { Router } from 'express';

const router = Router();

router.get('/global', (req, res) => {
    res.success({ leaderboard: [] });
});

export default router;
