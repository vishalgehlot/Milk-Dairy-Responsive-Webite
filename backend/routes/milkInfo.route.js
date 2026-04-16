import express from 'express';
import {createMilkInfoRecord, updateMilkInfoRecord, getMilkInfo } from '../controllers/milkInfo.controller.js';

const router = express.Router();

router.post('/create/:customer_id/:milkrate_id', createMilkInfoRecord);
router.get('/view/:customer_id', getMilkInfo);
router.put('/update/:id', updateMilkInfoRecord);


export default router;
