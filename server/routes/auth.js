import express from 'express';
import authMiddleware from '../middleware/auth.js';
import {
  register,
  login,
  getProfile,
  updateProfile,
  deleteProfile,
} from '../controllers/authController.js';

const router = express.Router();

// ==================== AUTH ROUTES ====================
// Each route connects a URL to a controller function

// Public routes (no login needed)
router.post('/register', register);       // CREATE - Sign up
router.post('/login', login);             // READ   - Login

// Protected routes (login needed - uses authMiddleware)
router.get('/profile', authMiddleware, getProfile);       // READ   - Get profile
router.put('/profile', authMiddleware, updateProfile);    // UPDATE - Edit profile
router.delete('/profile', authMiddleware, deleteProfile); // DELETE - Delete account

export default router;
