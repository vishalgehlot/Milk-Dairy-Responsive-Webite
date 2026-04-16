import MilkRate from '../models/milkRate.model.js';

export const createMilkRate = async (req, res) => {
  const { customer_id } = req.params; 
  try {
    const {month, cow_rate, buffalo_rate, mix_rate } = req.body;
    if (!customer_id || !month || !cow_rate || !buffalo_rate || !mix_rate) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingRate = await MilkRate.getRateByCustomerAndMonth(customer_id, month);    
    const filteredData = existingRate.filter(item => item.month === month);
    if (filteredData.length !== 0) {
      const updatedRate = { month, cow_rate, buffalo_rate, mix_rate };
      await MilkRate.updateMilkRate(customer_id, updatedRate);
      return res.status(200).json({ message: 'Milk Rate Updated Successfully', updatedRate });
    } else {
      const milkRate = new MilkRate(customer_id, month, cow_rate, buffalo_rate, mix_rate);
      await milkRate.createMilkRate();
      return res.status(200).json({ message: 'Milk Rate Created Successfully!', milkRate });
    } 
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to create or update Milk Rate', error });
  }
};

export const getMilkRate = async (req, res) => {
  const { customer_id } = req.params;
  try {
    const milkRate = await MilkRate.getMilkRate(customer_id);
    console.log("Milk Rate Indicate", milkRate);

    if (!milkRate) {
      return res.status(404).json({ message: 'Milk Rate not found for the customer' });
    }
    return res.status(200).json(milkRate);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to retrieve Milk Rate' });
  }
};

export const updateMilkRate = async (req, res) => {
  const { customer_id } = req.params;
  const { month, cow_rate, buffalo_rate, mix_rate } = req.body;

  try {
    const milkRate = await MilkRate.getMilkRate(customer_id);
    if (!milkRate) {
      return res.status(404).json({ message: 'Milk Rate not found for the customer' });
    }
    const updatedRate = { month, cow_rate, buffalo_rate, mix_rate };
    await MilkRate.updateMilkRate(customer_id, updatedRate);

    return res.status(200).json({ message: 'Milk Rate Updated Successfully' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to update Milk Rate', error });
  }
};
