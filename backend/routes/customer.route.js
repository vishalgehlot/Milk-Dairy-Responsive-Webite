import express from 'express';
import {
  createCustomer,
  viewAllCustomers,
  viewCustomerById,
  updateCustomer,
  deleteCustomer
} from '../controllers/customer.controller.js';

const router = express.Router();

router.post('/add', createCustomer);
router.get('/view', viewAllCustomers);
router.get('/viewById/:customer_id', viewCustomerById);
router.put('/update/:id', updateCustomer);
router.delete('/remove/:id', deleteCustomer);

export default router;
