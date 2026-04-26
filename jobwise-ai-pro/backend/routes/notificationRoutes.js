import express from 'express';import { protect } from '../middleware/auth.js';import { sendTopJobAlert } from '../controllers/notificationController.js';
const router=express.Router();router.post('/top-jobs',protect,sendTopJobAlert);export default router;
