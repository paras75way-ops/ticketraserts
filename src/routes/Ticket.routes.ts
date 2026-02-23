import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
const router = express.Router();
import { createTicket,getMyTickets,getAssignedTickets } from '../controllers/Ticket.controller';

router.post('/create', authMiddleware, createTicket);
router.get('/my-tickets', authMiddleware, getMyTickets);
router.get('/assigned-tickets', authMiddleware, getAssignedTickets);

export default router;