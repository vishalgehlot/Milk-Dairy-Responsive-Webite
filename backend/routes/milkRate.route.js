import express from 'express';
import { createMilkRate, getMilkRate, updateMilkRate } from '../controllers/milkRate.controller.js';

const router = express.Router();

router.post('/createRate/:customer_id', createMilkRate);
router.get('/viewByCustomerId/:customer_id', getMilkRate);
router.put('/update/:customer_id', updateMilkRate);

export default router;

