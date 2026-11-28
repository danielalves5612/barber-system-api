import { Router } from 'express';
const router = Router();
import BarberController from '../controllers/BarberController.js';
import LoginRequired from '../middlewares/LoginRequired.js';

router.get('/barbers', LoginRequired, BarberController.index);

export default router;
