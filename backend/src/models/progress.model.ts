import mongoose, { Schema, Document } from 'mongoose';

export interface IQuizResult {
  quizId: string;
  score: number;
  date: Date;
}

export interface IUserProgress extends Document {
  userId: string;
  hskLevel: number;
  lessonId: string;
  lessonsCompleted: string[];
  quizHistory: IQuizResult[];
  xp: number;
  lastActiveAt: Date;
}

const UserProgressSchema: Schema = new Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  hskLevel: {
    type: Number,
    required: true,
    min: 1,
    max: 4
  },
  lessonId: {
    type: String,
    required: true
  },
  lessonsCompleted: [{
    type: String
  }],
  quizHistory: [{
    quizId: { type: String, required: true },
    score: { type: Number, required: true },
    date: { type: Date, default: Date.now }
  }],
  xp: {
    type: Number,
    default: 0
  },
  lastActiveAt: {
    type: Date,
    default: Date.now
  }
});

// Compound index for user and HSK level
UserProgressSchema.index({ userId: 1, hskLevel: 1 });

export default mongoose.model<IUserProgress>('UserProgress', UserProgressSchema);
