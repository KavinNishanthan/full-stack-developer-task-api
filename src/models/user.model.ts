// Importing packages
import { Schema, model } from 'mongoose';

// Importing interfaces
import { IUser } from '../interfaces/model.interface';

const schema = new Schema<IUser>(
  {
    userId: {
      type: String,
      required: true
    },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: false, select: false },
    isOnboardingCompleted: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    lastLogin: { type: Date },
    // Onboarding fields
    currentStep: { type: Number, default: 1 },
    username: { type: String, default: '' },
    role: { type: String, default: '' },
    location: { type: String, default: '' },
    referralSource: { type: String, default: '' },
    goals: { type: [String], default: [] },
    interests: { type: [String], default: [] },
    profilePhoto: { type: String, default: '' },
    jobStatus: {
      type: String,
      enum: ['actively_seeking', 'not_looking', ''],
      default: ''
    }
  },
  { timestamps: true }
);

export default model<IUser>('user', schema);
