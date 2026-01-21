import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  userId: string;
  email: string;
  username: string;
  passwordHash: string;
  preferredLanguage: string;
  createdAt: Date;
  profileImageUrl?: string;
}

const UserSchema: Schema = new Schema({
  userId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    index: true
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    index: true
  },
  passwordHash: {
    type: String,
    required: true
  },
  preferredLanguage: {
    type: String,
    default: 'en',
    enum: ['en', 'zh', 'es', 'ar']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  profileImageUrl: {
    type: String,
    default: null
  }
});

export default mongoose.model<IUser>('User', UserSchema);
