// Importing packages
import { Router } from 'express';

// Importing routes
import authRoute from './auth.route';
import onboardingRoute from './onboarding.route';
import uploadRoute from './upload.route';

// Defining router
const router = Router();

// Non authorization routes
router.use('/auth', authRoute);

// Authorization required routes
router.use('/onboarding', onboardingRoute);
router.use('/upload', uploadRoute);

export default router;

