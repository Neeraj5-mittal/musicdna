import { Router } from 'express';
import { AuthController } from './auth.controller';
import { requireAuth } from '../middleware/authMiddleware';

const router = Router();

router.get('/login', AuthController.getSpotifyLoginUrl);
router.get('/callback', AuthController.spotifyCallback);
router.get('/me', requireAuth, AuthController.getMe);
router.post('/logout', requireAuth, AuthController.logout);

export default router;
