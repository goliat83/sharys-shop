import { Router } from 'express';
import { createOrder, getOrders, getOrder } from '../controllers/order.controller';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.get('/', getOrders);
router.post('/', createOrder);
router.get('/:id', getOrder);

export default router;
