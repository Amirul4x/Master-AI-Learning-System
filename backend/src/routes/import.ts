import express, { Request, Response } from 'express';
import multer from 'multer';
import { body, validationResult } from 'express-validator';
import fs from 'fs';
import path from 'path';
import { authenticateToken, isAdmin } from '../utils/auth';
import LessonContent from '../models/lesson.model';

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

/**
 * POST /api/import/lessons
 * Import lessons from uploaded JSON/CSV file 
 * Protected: Admin only
 */
router.post(
  '/lessons',
  authenticateToken,                        
  isAdmin,
  upload.single('file'),
  async (req: Request, res: Response): Promise<void> => {
    try {
      if (!req.file) {
        res.status(400).json({ error: 'No file uploaded' });
        return;
      }

      const fileContent = req.file.buffer.toString('utf-8');
      let lessons: any[];

      // Parse JSON
      try {
        lessons = JSON.parse(fileContent);
      } catch (parseError) {
        res.status(400).json({ error: 'Invalid JSON format' });
        return;
      }

      // Validate and import lessons
      const imported: any[] = [];
      const errors: any[] = [];

      for (const lessonData of lessons) {
        try {
          // Validate required fields
          if (!lessonData.hskLevel || !lessonData.lessonNumber || !lessonData.title) {
            errors.push({
              lessonNumber: lessonData.lessonNumber,
              error: 'Missing required fields'
            });
            continue;
          }

          // Check if lesson already exists
          const existing = await LessonContent.findOne({
            hskLevel: lessonData.hskLevel,
            lessonNumber: lessonData.lessonNumber
          });

          if (existing) {
            // Update existing lesson
            await LessonContent.updateOne(
              { _id: existing._id },
              { $set: lessonData }
            );
            imported.push({
              hskLevel: lessonData.hskLevel,
              lessonNumber: lessonData.lessonNumber,
              action: 'updated'
            });
          } else {
            // Create new lesson
            await LessonContent.create(lessonData);
            imported.push({
              hskLevel: lessonData.hskLevel,
              lessonNumber: lessonData.lessonNumber,
              action: 'created'
            });
          }
        } catch (error: any) {
          errors.push({
            lessonNumber: lessonData.lessonNumber,
            error: error.message
          });
        }
      }

      res.json({
        message: 'Import completed',
        imported: imported.length,
        errors: errors.length,
        details: { imported, errors }
      });
    } catch (error) {
      console.error('Import error:', error);
      res.status(500).json({ error: 'Failed to import lessons' });
    }
  }
);

/**
 * GET /api/import/template
 * Download lesson import template
 */
router.get('/template', (req: Request, res: Response): void => {
  const template = [
    {
      hskLevel: 1,
      lessonNumber: 1,
      title: "Lesson 1: Greetings",
      lines: [
        {
          lineId: "line1",
          chinese: "你好",
          pinyin: "nǐ hǎo",
          translation: "Hello",
          words: [
            {
              word: "你",
              pinyin: "nǐ",
              meaning: "you"
            },
            {
              word: "好",
              pinyin: "hǎo",
              meaning: "good"
            }
          ]
        }
      ],
      grammarPoints: [
        {
          id: "gp1",
          title: "Basic Greetings",
          description: "你好 (nǐ hǎo) is the most common way to greet someone in Chinese.",
          examples: [
            {
              chinese: "你好吗？",
              pinyin: "nǐ hǎo ma?",
              translation: "How are you?"
            }
          ]
        }
      ]
    }
  ];

  res.json({
    message: 'Lesson import template',
    template,
    instructions: {
      format: 'JSON array',
      requiredFields: ['hskLevel', 'lessonNumber', 'title', 'lines', 'grammarPoints'],
      usage: 'Fill in your lesson data following this structure and upload via POST /api/import/lessons'
    }
  });
});

export default router;
