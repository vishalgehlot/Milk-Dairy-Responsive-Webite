import MilkRate from '../models/milkRate.model.js';
import MilkInfo from '../models/milkInfo.model.js';

export const createMilkInfoRecord = async (req, res) => {
  try {
    const { customer_id, milkrate_id} = req.params;
    const { month, daytype, milk_type, milk_quantity } = req.body;

    if (!customer_id ||!milkrate_id || !month || !daytype || !milk_type || !milk_quantity) {
      return res.status(400).json({ message: 'All Fields are Required' });
    }
    console.log('milkrate_id:', milkrate_id);
    const isDuplicate = await MilkInfo.checkDuplicateEntry(customer_id, month, daytype, milk_type);
    if (isDuplicate) {
      return res.status(400).json({ message: 'Duplicate Entry: Milk type already exists for this customer, date, and daytype.' });
    }

    const milkRate = await MilkRate.getMilkRateById(milkrate_id);
    if (!milkRate) {
      return res.status(404).json({ message: 'Milk Rate not found for the specified milkrate_id' });
    }
    let rate;
    if (milk_type === 'cow_milk') {
      rate = milkRate.cow_rate;
    } else if (milk_type === 'buffalo_milk') {
      rate = milkRate.buffalo_rate;
    } else if (milk_type === 'mix_milk') {
      rate = milkRate.mix_rate;
    } else {
      return res.status(400).json({ message: `Invalid milk type: ${milk_type}` });
    }
    console.log("Rate of the milk", rate);

    if (!rate) {
      return res.status(400).json({ message: `Milk rate for ${milk_type} is undefined or zero.` });
    }

    const total_amount = milk_quantity * rate;
    console.log("Total Amount of the Milk", total_amount);


    const milkInfo = new MilkInfo(customer_id, milkrate_id, month, daytype, milk_type, milk_quantity, total_amount);
    console.log("Milk Info", milkInfo);

    const result = await milkInfo.createMilkInfo();

    return res.status(200).json({ message: 'Milk Information Inserted Successfully!', result });
  } catch (error) {
    console.error('Error details:', error);
    res.status(500).json({ message: 'Failed to create Milk Info', error: error.message || error });
  }
};

export const getMilkInfo = async (req, res) => {
  const { customer_id } = req.params;
  try {
    const data = await MilkInfo.getMilkInfoByCustomer(customer_id);
    console.log('Fetched Data:', data);

    if (Array.isArray(data)) {
      console.log('Data is an array with length:', data.length);
      
      if (data.length > 0) {
        console.log('Data content:', data);
        return res.status(200).json(data);  
      } else {
        console.log('Data is an empty array');
        return res.status(404).json({ message: "No information found for the specified customer." });
      }

    } else {
      console.log('Data is not an array or is undefined:', data);
      return res.status(404).json({ message: "No information found for the specified customer." });
    }

  } catch (error) {
    console.error('Error fetching milk info:', error);
    return res.status(500).json({ message: 'Failed to retrieve milk info' });
  }
};

// export const updateMilkInfoRecord = async (req, res) => {
//   const { customer_id, milkrate_id, month, daytype, milk_type, milk_quantity } = req.body;

//   try {
//     if (!customer_id || !milkrate_id || !month || !daytype || !milk_type || !milk_quantity) {
//       return res.status(400).json({ message: 'All fields are required' });
//     }

//     const existingRecord = await MilkInfo.getMilkInfoByCustomer(customer_id, milkrate_id, month, daytype, milk_type);
//     console.log('Existing Record Show in milkinfo stored the data', existingRecord);

//     if (existingRecord.length === 0) {
//       return res.status(404).json({ message: 'No record found for the specified details' });
//     }

//     const milkRate = await MilkRate.getMilkRateById(milkrate_id);
//     console.log("Milk Rate", milkRate);

//     if (!milkRate) {
//       return res.status(404).json({ message: 'Milk rate not found for the specified milkrate_id' });
//     }

//     let rate;
//     if (milk_type === 'cow_milk') {
//       rate = milkRate.cow_rate;
//     } else if (milk_type === 'buffalo_milk') {
//       rate = milkRate.buffalo_rate;
//     } else if (milk_type === 'mix_milk') {
//       rate = milkRate.mix_rate;
//     } else {
//       return res.status(400).json({ message: `Invalid milk type: ${milk_type}` });
//     }
//     console.log("Rate of the milk", rate);


//     if (!rate) {
//       return res.status(400).json({ message: `Milk rate for ${milk_type} is undefined or zero.` });
//     }

//     const total_amount = milk_quantity * rate;

//     const result = await MilkInfo.updateMilkInfo(customer_id, milkrate_id, month, daytype, milk_type, milk_quantity, total_amount);

//     return res.status(200).json({ message: 'Milk Info Updated Successfully!', result });
//   } catch (error) {
//     console.error('Error details:', error);
//     res.status(500).json({ message: 'Failed to update Milk Info', error: error.message || error });
//   }
// };


export const updateMilkInfoRecord = async (req, res) => {
  const { id } = req.params; 
  const { milk_quantity } = req.body;
  try {
    if (!id || milk_quantity == null) {
      return res.status(400).json({ message: 'id and milk_quantity are required' });
    }

    const milkInfo = await MilkInfo.getMilkInfoById(id);
    if (!milkInfo) {
      return res.status(404).json({ message: 'Milk info record not found for the specified id' });
    }

    const { milkrate_id, milk_type } = milkInfo;
    const milkRate = await MilkRate.getMilkRateById(milkrate_id);
    if (!milkRate) {
      return res.status(404).json({ message: 'Milk rate not found for the specified milkrate_id' });
    }

    let rate;
    switch (milk_type) {
      case 'buffalo_milk':
        rate = milkRate.buffalo_rate;
        break;
      case 'cow_milk':
        rate = milkRate.cow_rate;
        break;
      case 'mix_milk':
        rate = milkRate.mix_rate;
        break;
      default:
        return res.status(400).json({ message: 'Invalid milk type' });
    }

    const total_amount = milk_quantity * rate;

    const result = await MilkInfo.updateMilkQuantityAndAmount(id, milk_quantity, total_amount);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'No record found for the specified id' });
    }

    return res.status(200).json({ message: 'Milk quantity and total amount updated successfully!' });
  } catch (error) {
    console.error('Error details:', error);
    res.status(500).json({ message: 'Failed to update milk quantity and total amount', error: error.message || error });
  }
};







