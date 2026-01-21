import express, { Request, Response } from 'express';
import { query, param, validationResult } from 'express-validator';
import LessonContent from '../models/lesson.model';
import { authenticateToken } from '../utils/auth';

const router = express.Router();

/**
 * GET /api/lessons?hsk=1
 * Get list of lessons for an HSK level
 */
router.get(
  '/',
  authenticateToken,
  [query('hsk').isInt({ min: 1, max: 4 })],
  async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const hskLevel = parseInt(req.query.hsk as string);

      const lessons = await LessonContent.find({ hskLevel })
        .select('hskLevel lessonNumber title')
        .sort({ lessonNumber: 1 });

      res.json({ lessons, count: lessons.length });
    } catch (error) {
      console.error('Get lessons error:', error);
      res.status(500).json({ error: 'Failed to get lessons' });
    }
  }
);

/**
 * GET /api/lessons/:lessonId
 * Get lesson content by ID
 */
router.get(
  '/:lessonId',
  authenticateToken,
  [param('lessonId').isMongoId()],
  async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { lessonId } = req.params;

      const lesson = await LessonContent.findById(lessonId);
      if (!lesson) {
        res.status(404).json({ error: 'Lesson not found' });
        return;
      }

      res.json({ lesson });
    } catch (error) {
      console.error('Get lesson error:', error);
      res.status(500).json({ error: 'Failed to get lesson' });
    }
  }
);

/**
 * GET /api/lessons/by-number/:hsk/:number
 * Get lesson by HSK level and lesson number
 */
router.get(
  '/by-number/:hsk/:number',
  authenticateToken,
  [
    param('hsk').isInt({ min: 1, max: 4 }),
    param('number').isInt({ min: 1 })
  ],
  async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const hskLevel = parseInt(req.params.hsk);
      const lessonNumber = parseInt(req.params.number);

      const lesson = await LessonContent.findOne({ hskLevel, lessonNumber });
      if (!lesson) {
        res.status(404).json({ error: 'Lesson not found' });
        return;
      }

      res.json({ lesson });
    } catch (error) {
      console.error('Get lesson by number error:', error);
      res.status(500).json({ error: 'Failed to get lesson' });
    }
  }
);

export default router;
