import express from 'express'
import { login, logout, register,getMe } from '../controllers/authControllers.js';
import protect from '../middleware/authMiddleware.js';
const router = express.Router();
router.post('/register',register);
router.post('/login',login);
router.post('/logout',logout);
router.get("/me",protect,getMe);
export default router;