import express, { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { authenticateToken } from '../utils/auth';
import { deepseekClient } from '../utils/deepseek';
import LessonContent from '../models/lesson.model';
import UserProgress from '../models/progress.model';
import QuizResult from '../models/quiz.model';

const router = express.Router();

/**
 * POST /api/ai/chat
 * General AI chat for Chinese learning (no authentication required)
 */
router.post(
  '/chat',
  [body('message').notEmpty().trim()],
  async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { message, context = 'chinese_learning' } = req.body;

      console.log('Chat request received:', message);

      try {
        // Get AI response using the help bot method
        const response = await deepseekClient.helpBot('guest', message);
        console.log('AI response generated:', response);
        res.json({ response });
      } catch (aiError: any) {
        console.error('DeepSeek API error:', aiError);
        // Return a friendly fallback message if AI fails
        res.json({ 
          response: `I'm currently having trouble connecting to my AI brain, but I'm here to help with Chinese learning! Your question was: "${message}". Please try again in a moment, or ask me something else about Chinese language, grammar, or culture!` 
        });
      }
    } catch (error) {
      console.error('Chat error:', error);
      res.status(500).json({ error: 'Failed to get AI response' });
    }
  }
);

/**
 * POST /api/ai/grammar
 * Grammar tutor for lesson-specific questions
 */
router.post(
  '/grammar',
  authenticateToken,
  [
    body('lessonId').isMongoId(),
    body('question').notEmpty().trim()
  ],
  async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { userId } = (req as any).user;
      const { lessonId, question } = req.body;

      // Get lesson content
      const lesson = await LessonContent.findById(lessonId);
      if (!lesson) {
        res.status(404).json({ error: 'Lesson not found' });
        return;
      }

      // Get AI response
      const response = await deepseekClient.grammarTutor(
        userId,
        lessonId,
        question,
        {
          lines: lesson.lines,
          grammarPoints: lesson.grammarPoints
        }
      );

      res.json({ response });
    } catch (error) {
      console.error('Grammar tutor error:', error);
      res.status(500).json({ error: 'Failed to get grammar help' });
    }
  }
);

/**
 * POST /api/ai/help
 * General help bot
 */
router.post(
  '/help',
  authenticateToken,
  [body('question').notEmpty().trim()],
  async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { userId } = (req as any).user;
      const { question } = req.body;

      const response = await deepseekClient.helpBot(userId, question);

      res.json({ response });
    } catch (error) {
      console.error('Help bot error:', error);
      res.status(500).json({ error: 'Failed to get help' });
    }
  }
);

/**
 * POST /api/ai/practice
 * Roleplay practice
 */
router.post(
  '/practice',
  authenticateToken,
  [
    body('lessonId').isMongoId(),
    body('userInput').notEmpty().trim(),
    body('scenario').notEmpty().trim(),
    body('conversationHistory').optional().isArray()
  ],
  async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { userId } = (req as any).user;
      const { lessonId, userInput, scenario, conversationHistory = [] } = req.body;

      const response = await deepseekClient.practiceRoleplay(
        userId,
        lessonId,
        userInput,
        scenario,
        conversationHistory
      );

      res.json({ response });
    } catch (error) {
      console.error('Practice error:', error);
      res.status(500).json({ error: 'Failed to process practice' });
    }
  }
);

/**
 * POST /api/ai/recommend
 * Get personalized recommendations
 */
router.post(
  '/recommend',
  authenticateToken,
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { userId } = (req as any).user;

      // Get user progress
      const progress = await UserProgress.findOne({ userId }).sort({ lastActiveAt: -1 });
      if (!progress) {
        res.status(404).json({ error: 'No progress found' });
        return;
      }

      // Get quiz results
      const quizResults = await QuizResult.find({ userId })
        .sort({ date: -1 })
        .limit(10);

      const response = await deepseekClient.getRecommendations(
        userId,
        progress,
        quizResults
      );

      res.json({ recommendations: response });
    } catch (error) {
      console.error('Recommendations error:', error);
      res.status(500).json({ error: 'Failed to get recommendations' });
    }
  }
);

export default router;
