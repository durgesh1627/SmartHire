import express from 'express';import { protect,adminOnly } from '../middleware/auth.js';import { adminStats,listUsers } from '../controllers/adminController.js';
const router=express.Router();router.get('/stats',protect,adminOnly,adminStats);router.get('/users',protect,adminOnly,listUsers);export default router;
