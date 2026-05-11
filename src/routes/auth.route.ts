// Importing packages
import { Router } from 'express';

// Importing controllers
import authController from '../controllers/auth.controller';

// Importing middlewares
import authMiddleware from '../middlewares/auth.middleware';

// Defining routers
const router = Router();

// Manual Register routes
router.post('/register', authController.handleRegister);

// Login routes
router.post('/login', authController.handleLogin);

// Session verification route (protected)
router.get('/verify', authMiddleware, authController.handleVerify);

export default router;
