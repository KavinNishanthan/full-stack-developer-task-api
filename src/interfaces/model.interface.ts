export interface IUser {
  userId?: string;
  name: string;
  email: string;
  password: string;
  isOnboardingCompleted?: boolean;
  isActive?: boolean;
  lastLogin?: Date;
  // Onboarding fields
  currentStep?: number;
  username?: string;
  role?: string;
  location?: string;
  referralSource?: string;
  goals?: string[];
  interests?: string[];
  profilePhoto?: string;
  jobStatus?: 'actively_seeking' | 'not_looking' | '';
  createdAt?: Date;
  updatedAt?: Date;
}
