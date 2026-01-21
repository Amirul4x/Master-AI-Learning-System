import mongoose, { Schema, Document } from 'mongoose';

export interface IQuizDetails {
  questionId: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
}

export interface IQuizResult extends Document {
  userId: string;
  quizId: string;
  score: number;
  date: Date;
  details: IQuizDetails[];
}

const QuizResultSchema: Schema = new Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  quizId: {
    type: String,
    required: true,
    index: true
  },
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  date: {
    type: Date,
    default: Date.now,
    index: true
  },
  details: [{
    questionId: { type: String, required: true },
    userAnswer: { type: String, required: true },
    correctAnswer: { type: String, required: true },
    isCorrect: { type: Boolean, required: true }
  }]
});

// Compound index for user and quiz
QuizResultSchema.index({ userId: 1, quizId: 1 });

export default mongoose.model<IQuizResult>('QuizResult', QuizResultSchema);
