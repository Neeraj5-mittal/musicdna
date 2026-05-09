import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware';
import { ShareCard } from '../models/ShareCard.model';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

router.post('/generate', requireAuth, async (req: any, res: any, next) => {
  try {
    const { personalityId, theme, type } = req.body;
    
    // In a full implementation, you would use puppeteer to generate the image
    // For now we mock the generation process and return a url
    
    const cardId = uuidv4();
    const card = await ShareCard.create({
      userId: req.user!._id,
      personalityId,
      cardId,
      theme: theme || 'obsidian',
      type: type || 'story',
      imageUrl: `https://mock.image.host/${cardId}.png`,
      publicUrl: `${process.env.FRONTEND_URL}/share/${cardId}`
    });

    res.success({ card });
  } catch (error) {
    next(error);
  }
});

router.get('/:cardId', async (req: any, res: any, next) => {
    try {
        const card = await ShareCard.findOne({ cardId: req.params.cardId }).populate('userId', 'displayName avatarUrl');
        if (!card) return res.status(404).json({ error: 'Card not found' });
        
        // increment views
        card.views += 1;
        await card.save();

        res.success({ card });
    } catch (error) {
        next(error);
    }
});

export default router;
