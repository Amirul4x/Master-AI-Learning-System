#!/usr/bin/env ts-node

/**
 * HSK Lesson Import Script
 * 
 * Usage:
 *   npm run import:lessons -- --file=./data/lessons.json
 *   npm run import:lessons -- --file=./data/hsk1.csv --hsk=1
 * 
 * Expected JSON format:
 * [
 *   {
 *     "hskLevel": 1,
 *     "lessonNumber": 1,
 *     "title": "Lesson Title",
 *     "lines": [...],
 *     "grammarPoints": [...]
 *   }
 * ]
 */

import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import LessonContent from '../models/lesson.model';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mandarin_master';

interface ImportStats {
  total: number;
  created: number;
  updated: number;
  errors: number;
}

/**
 * Parse command line arguments
 */
function parseArgs(): { file?: string; hsk?: number } {
  const args = process.argv.slice(2);
  const result: any = {};

  args.forEach(arg => {
    if (arg.startsWith('--file=')) {
      result.file = arg.split('=')[1];
    }
    if (arg.startsWith('--hsk=')) {
      result.hsk = parseInt(arg.split('=')[1]);
    }
  });

  return result;
}

/**
 * Import lessons from JSON file
 */
async function importLessons(filePath: string): Promise<ImportStats> {
  const stats: ImportStats = {
    total: 0,
    created: 0,
    updated: 0,
    errors: 0
  };

  try {
    // Read file
    const absolutePath = path.resolve(filePath);
    
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`File not found: ${absolutePath}`);
    }

    const fileContent = fs.readFileSync(absolutePath, 'utf-8');
    const lessons = JSON.parse(fileContent);

    if (!Array.isArray(lessons)) {
      throw new Error('File must contain an array of lessons');
    }

    stats.total = lessons.length;
    console.log(`📚 Found ${stats.total} lessons to import`);

    // Process each lesson
    for (const lessonData of lessons) {
      try {
        // Validate required fields
        if (!lessonData.hskLevel || !lessonData.lessonNumber || !lessonData.title) {
          console.error(`❌ Missing required fields for lesson ${lessonData.lessonNumber || 'unknown'}`);
          stats.errors++;
          continue;
        }

        // Check if lesson exists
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
          console.log(`✏️  Updated HSK-${lessonData.hskLevel} Lesson ${lessonData.lessonNumber}: ${lessonData.title}`);
          stats.updated++;
        } else {
          // Create new lesson
          await LessonContent.create(lessonData);
          console.log(`✅ Created HSK-${lessonData.hskLevel} Lesson ${lessonData.lessonNumber}: ${lessonData.title}`);
          stats.created++;
        }
      } catch (error: any) {
        console.error(`❌ Error processing lesson ${lessonData.lessonNumber}:`, error.message);
        stats.errors++;
      }
    }

    return stats;
  } catch (error: any) {
    console.error('❌ Import error:', error.message);
    throw error;
  }
}

/**
 * Main execution
 */
async function main() {
  console.log('🚀 Starting HSK Lesson Import...\n');

  try {
    // Parse arguments
    const args = parseArgs();

    if (!args.file) {
      console.error('❌ Error: --file argument is required');
      console.log('\nUsage: npm run import:lessons -- --file=./data/lessons.json');
      process.exit(1);
    }

    // Connect to MongoDB
    console.log(`📡 Connecting to MongoDB...`);
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB\n');

    // Import lessons
    const stats = await importLessons(args.file);

    // Print summary
    console.log('\n📊 Import Summary:');
    console.log(`   Total lessons: ${stats.total}`);
    console.log(`   ✅ Created: ${stats.created}`);
    console.log(`   ✏️  Updated: ${stats.updated}`);
    console.log(`   ❌ Errors: ${stats.errors}`);

    // Close connection
    await mongoose.connection.close();
    console.log('\n✅ Import completed successfully!');
    process.exit(0);
  } catch (error: any) {
    console.error('\n❌ Fatal error:', error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
}

// Run if executed directly
if (require.main === module) {
  main();
}

export { importLessons };
