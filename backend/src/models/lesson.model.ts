import mongoose, { Schema, Document } from 'mongoose';

export interface IWord {
  word: string;
  pinyin: string;
  meaning: string;
  audioUrl?: string;
}

export interface ILine {
  lineId: string;
  chinese: string;
  pinyin: string;
  translation: string;
  words: IWord[];
}

export interface IGrammarExample {
  chinese: string;
  pinyin: string;
  translation: string;
}

export interface IGrammarPoint {
  id: string;
  title: string;
  description: string;
  examples: IGrammarExample[];
}

export interface IAudioFiles {
  lineAudioUrls: string[];
  wordAudioUrls: string[];
}

export interface ILessonContent extends Document {
  hskLevel: number;
  lessonNumber: number;
  title: string;
  lines: ILine[];
  grammarPoints: IGrammarPoint[];
  audioFiles?: IAudioFiles;
  videoUrl?: string;
}

const LessonContentSchema: Schema = new Schema({
  hskLevel: {
    type: Number,
    required: true,
    min: 1,
    max: 4,
    index: true
  },
  lessonNumber: {
    type: Number,
    required: true,
    index: true
  },
  title: {
    type: String,
    required: true
  },
  lines: [{
    lineId: { type: String, required: true },
    chinese: { type: String, required: true },
    pinyin: { type: String, required: true },
    translation: { type: String, required: true },
    words: [{
      word: { type: String, required: true },
      pinyin: { type: String, required: true },
      meaning: { type: String, required: true },
      audioUrl: { type: String }
    }]
  }],
  grammarPoints: [{
    id: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    examples: [{
      chinese: { type: String, required: true },
      pinyin: { type: String, required: true },
      translation: { type: String, required: true }
    }]
  }],
  audioFiles: {
    lineAudioUrls: [{ type: String }],
    wordAudioUrls: [{ type: String }]
  },
  videoUrl: {
    type: String
  }
});

// Compound index for HSK level and lesson number
LessonContentSchema.index({ hskLevel: 1, lessonNumber: 1 }, { unique: true });

export default mongoose.model<ILessonContent>('LessonContent', LessonContentSchema);
