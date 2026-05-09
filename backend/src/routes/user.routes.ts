import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware';
import { User } from '../models/User.model';

const router = Router();

router.put('/settings', requireAuth, async (req: any, res: any, next) => {
    try {
        const { publicProfile, shareOnLeaderboard } = req.body;
        const user = await User.findByIdAndUpdate(
            req.user!._id, 
            { $set: { 'settings.publicProfile': publicProfile, 'settings.shareOnLeaderboard': shareOnLeaderboard } },
            { new: true }
        );
        res.success({ user });
    } catch(err) {
        next(err);
    }
});

export default router;
