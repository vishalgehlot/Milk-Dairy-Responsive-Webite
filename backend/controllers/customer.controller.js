import Customer from '../models/customer.model.js';

export const createCustomer = async (req, res) => {
  try {
    const { full_name, email, phone_number, age, address, advance_money, start_date } = req.body;

    console.log("Request Body:", req.body);

    if (!full_name || !email) {
      return res.status(400).json({ status: 'error', error: 'Full name and email are required' });
    }

    const newCustomer = new Customer(
      null,
      full_name,
      email,
      phone_number || '',
      age || 0,
      address || '',
      advance_money || 0,
      start_date || new Date()
    );

    await newCustomer.createCustomer();
    return res.status(200).json({ message: 'Customer Added Successfully', newCustomer });
  } catch (error) {
    console.error("Error in createCustomer:", error);
    return res.status(500).json({ status: 'error', error: 'Internal Server Error' });
  }
};


export const viewAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.viewAllCustomers();
    return res.status(200).json({ 'View All Customers': customers });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const viewCustomerById = async (req, res) => {
  try {
    const customer = await Customer.viewCustomerById(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });
    return res.status(200).json({ message: "Customer data retrieved successfully", customer });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateCustomer = async (req, res) => {
  try {
    const { full_name, email, phone_number, age, address, advance_money, start_date } = req.body;
    const updatedCustomer = new Customer(req.params.id, full_name, email, phone_number, age, address, advance_money, start_date);

    const updatedResult = await updatedCustomer.updateCustomer();
    if (updatedResult.affectedRows === 0) {
      return res.status(404).json({ message: 'Customer not found or no changes made' });
    }
    return res.status(200).json({ message: 'Customer updated successfully', updatedResult });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Email already exists' });
    }
    return res.status(500).json({ message: error.message });
  }
};

export const deleteCustomer = async (req, res) => {
  try {
    const deletedResult = await Customer.deleteCustomer(req.params.id);
    if (deletedResult.affectedRows === 0) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    return res.status(200).json({ message: 'Customer deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
