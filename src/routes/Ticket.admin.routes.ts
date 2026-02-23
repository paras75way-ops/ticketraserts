import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
const router = express.Router();
import {getAllActivity} from '../controllers/Ticket.admin.controller';

router.get('/activity', authMiddleware, getAllActivity);
export default router;