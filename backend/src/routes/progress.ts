import express, { Request, Response } from 'express';
import { param, body, validationResult } from 'express-validator';
import { authenticateToken } from '../utils/auth';
import UserProgress from '../models/progress.model';

const router = express.Router();

/**
 * GET /api/progress/:userId
 * Get user progress
 */
router.get(
  '/:userId',
  authenticateToken,
  [param('userId').notEmpty()],
  async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { userId } = req.params;
      
      // Ensure user can only access their own progress
      const requestingUser = (req as any).user;
      if (requestingUser.userId !== userId) {
        res.status(403).json({ error: 'Forbidden' });
        return;
      }

      const progress = await UserProgress.find({ userId }).sort({ lastActiveAt: -1 });

      res.json({ progress });
    } catch (error) {
      console.error('Get progress error:', error);
      res.status(500).json({ error: 'Failed to get progress' });
    }
  }
);

/**
 * POST /api/progress/update
 * Update user progress
 */
router.post(
  '/update',
  authenticateToken,
  [
    body('lessonId').notEmpty(),
    body('percentCompleted').isInt({ min: 0, max: 100 }),
    body('xpDelta').optional().isInt({ min: 0 })
  ],
  async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { userId } = (req as any).user;
      const { lessonId, percentCompleted, xpDelta = 0, hskLevel } = req.body;

      // Find or create progress record
      let progress = await UserProgress.findOne({ userId, lessonId });

      if (progress) {
        // Update existing progress
        progress.lastActiveAt = new Date();
        progress.xp += xpDelta;
        
        // If lesson is completed, add to lessonsCompleted
        if (percentCompleted === 100 && !progress.lessonsCompleted.includes(lessonId)) {
          progress.lessonsCompleted.push(lessonId);
        }
        
        await progress.save();
      } else {
        // Create new progress
        progress = await UserProgress.create({
          userId,
          hskLevel: hskLevel || 1,
          lessonId,
          lessonsCompleted: percentCompleted === 100 ? [lessonId] : [],
          quizHistory: [],
          xp: xpDelta,
          lastActiveAt: new Date()
        });
      }

      res.json({ message: 'Progress updated', progress });
    } catch (error) {
      console.error('Update progress error:', error);
      res.status(500).json({ error: 'Failed to update progress' });
    }
  }
);

/**
 * GET /api/progress/:userId/hsk/:hskLevel
 * Get progress for specific HSK level
 */
router.get(
  '/:userId/hsk/:hskLevel',
  authenticateToken,
  [
    param('userId').notEmpty(),
    param('hskLevel').isInt({ min: 1, max: 4 })
  ],
  async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { userId, hskLevel } = req.params;
      
      const requestingUser = (req as any).user;
      if (requestingUser.userId !== userId) {
        res.status(403).json({ error: 'Forbidden' });
        return;
      }

      const progress = await UserProgress.find({ 
        userId, 
        hskLevel: parseInt(hskLevel) 
      }).sort({ lastActiveAt: -1 });

      res.json({ progress });
    } catch (error) {
      console.error('Get HSK progress error:', error);
      res.status(500).json({ error: 'Failed to get HSK progress' });
    }
  }
);

export default router;
