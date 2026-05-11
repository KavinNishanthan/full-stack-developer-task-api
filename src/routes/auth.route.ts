// Importing packages
import { Router } from 'express';

// Importing controllers
import authController from '../controllers/auth.controller';

// Defining routers
const router = Router();

// Manual Register routes
router.post('/register', authController.handleRegister);

// Login routes
router.post('/login', authController.handleLogin);

export default router;
