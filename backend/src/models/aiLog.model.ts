import mongoose, { Schema, Document } from 'mongoose';

export interface IAILog extends Document {
  userId: string;
  lessonId?: string;
  timestamp: Date;
  direction: 'user' | 'ai';
  message: string;
  metadata: Record<string, any>;
}

const AILogSchema: Schema = new Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  lessonId: {
    type: String,
    index: true
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  direction: {
    type: String,
    required: true,
    enum: ['user', 'ai']
  },
  message: {
    type: String,
    required: true
  },
  metadata: {
    type: Schema.Types.Mixed,
    default: {}
  }
});

// TTL index to automatically delete logs after retention period (90 days default)
AILogSchema.index(
  { timestamp: 1 },
  { expireAfterSeconds: parseInt(process.env.AI_LOGS_RETENTION_DAYS || '90') * 24 * 60 * 60 }
);

export default mongoose.model<IAILog>('AILog', AILogSchema);
