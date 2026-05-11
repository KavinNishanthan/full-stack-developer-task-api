// Importing packages
import { Router } from 'express';

// Importing controllers
import onboardingController from '../controllers/onboarding.controller';

// Importing middlewares
import authMiddleware from '../middlewares/auth.middleware';

// Defining router
const router = Router();

// All onboarding routes require authentication
router.use(authMiddleware);

// Save step data
router.post('/save', onboardingController.handleSaveStep);

// Get all onboarding data
router.get('/data', onboardingController.handleGetData);

// Get current step
router.get('/current-step', onboardingController.handleGetCurrentStep);

// Complete onboarding
router.post('/complete', onboardingController.handleComplete);

export default router;
