import React, { useState, useEffect } from 'react';
import axios from 'axios';
import dayjs from 'dayjs';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';

const MilkEntryList = () => {
  const { customer_id} = useParams();

  const [selectedMonth, setSelectedMonth] = useState(() => {return localStorage.getItem('selectedMonth') || dayjs().format('YYYY-MM');});
  const [formData, setFormData] = useState({month: '',cow_rate: '',buffalo_rate: '',mix_rate: '',});
  const [isFormVisible, setIsFormVisible] = useState(false);
  const initialMilkRates = JSON.parse(localStorage.getItem('milkRates') || '[]',);
  const [milkRates, setMilkRates] = useState(initialMilkRates);
  const initialMilkEntry = JSON.parse(localStorage.getItem('milkEntries') || '[]');
  const [milkEntries, setMilkEntries] = useState(initialMilkEntry);
  const [editingRowMonth, setEditingRowMonth] = useState({milk_quantity: '',total_amount: '',});
  const [editedData, setEditedData] = useState([]);
  const [milkFormData, setMilkFormData] = useState({month: "", daytype: "", milk_type: "", milk_quantity: "", total_amount: ""});
  const [activeDate, setActiveDate] = useState(null); 


  const navigate = useNavigate();

  //CREATE RATE API
  const handleSubmit = async () => {
    if (customer_id && formData) {
      try {
        console.log('CUSTOMER ID:', customer_id, 'FORM DATA:', formData);
        const milkRateData = {
          month: formData.month,
          cow_rate: formData.cow_rate,
          buffalo_rate: formData.buffalo_rate,
          mix_rate: formData.mix_rate,
        };
        const response = await axios.post(
          `http://localhost:3000/milkrate/createRate/${customer_id}`,
          milkRateData,
        );

        console.log(
          'Milk Rate created or updated successfully....!',
          response.data,
        );

        if (response.data && response.data.milkRate) {
          const newMilkRate = response.data.milkRate;

          setMilkRates((prevRates) => {
            const existingIndex = prevRates.findIndex(
              (rate) => rate.month === newMilkRate.month,
            );

            if (existingIndex !== -1) {
              const updatedRates = [...prevRates];
              updatedRates[existingIndex] = newMilkRate;
              return updatedRates;
            } else {
              return [...prevRates, newMilkRate];
            }
          });

          const updatedMilkRates = [...milkRates, newMilkRate];
          localStorage.setItem('milkRates', JSON.stringify(updatedMilkRates));

          setIsFormVisible(false);
          Swal.fire(
            'Success',
            'Milk Rate created or updated successfully.....!',
            'success',
          );
        } else {
          console.error('No milkRate found in response');
          Swal.fire('Error', 'Failed to create or update milk rate.', 'error');
        }
      } catch (error) {
        console.error('Error creating or updating milk rate:', error);
        Swal.fire(
          'Error',
          'There was an error creating or updating the milk rate.',
          'error',
        );
      }
    } else {
      console.log('Customer ID or Form Data is missing');
      Swal.fire(
        'Error',
        'Customer ID or Form Data is missing. Please check the form.',
        'error',
      );
    }
  };

  const handleChange = (e) => {
    const month = e.target.value;
    setSelectedMonth(month);
    localStorage.setItem('selectedMonth', month);

    const { name, value } = e.target;
    if (name === 'month') {
      const formattedMonth = dayjs(value).format('YYYY-MM'); // Format as YYYY-MM
      const formattedDate = dayjs(formattedMonth)
        .startOf('month')
        .format('YYYY-MM-DD'); // Store as YYYY-MM-01

      setFormData((prevState) => ({
        ...prevState,
        [name]: formattedDate,
      }));
    } else {
      setFormData((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  const handleItemClick = (item) => {
    console.log(`You clicked on ${item}`);
    setSelectedMonth(item);
    validateRateFor(item);
  };

  useEffect(() => {
    localStorage.setItem('selectedMonth', selectedMonth);
  }, [selectedMonth]);

  //FETCH RATE AND MILK DATA API
  useEffect(() => {
    const storedMilkRates = JSON.parse(
      localStorage.getItem('milkRates') || '[]',
    );
    const storedMilkEntries = JSON.parse(
      localStorage.getItem('milkInfo') || '[]',
    );

    if (storedMilkRates.length > 0) setMilkRates(storedMilkRates);
    if (storedMilkEntries.length > 0) setMilkEntries(storedMilkEntries);

    if (customer_id) {
      axios
        .get(`http://localhost:3000/milkrate/viewByCustomerId/${customer_id}`)
        .then((response) => {
          const fetchedMilkRates = response.data;
          setMilkRates(fetchedMilkRates);
          localStorage.setItem('milkRates', JSON.stringify(fetchedMilkRates));
        })
        .catch((error) => {
          console.error('Error fetching milk rate data:', error);
          if (error.response) {
            console.error('Response error:', error.response.data);
          } else if (error.request) {
            console.error('No response received:', error.request);
          } else {
            console.error('Request setup error:', error.message);
          }
        });

      axios
        .get(`http://localhost:3000/milkinfo/view/${customer_id}`)
        .then((response) => {
          const fetchedMilkEntries = response.data;
          setMilkEntries(fetchedMilkEntries);
          localStorage.setItem(
            'milkEntries',
            JSON.stringify(fetchedMilkEntries),
          );
        })
        .catch((error) => {
          console.error('Error fetching milk entries:', error);
          if (error.response) {
            console.error('Response error:', error.response.data);
          } else if (error.request) {
            console.error('No response received:', error.request);
          } else {
            console.error('Request setup error:', error.message);
          }
        });
    }
  }, [customer_id]);

  const formattedSelectedMonth = dayjs(selectedMonth, 'YYYY-MM').format(
    'YYYY-MM',
  );

  const filteredAndSortedMilkRates = milkRates
    .filter((rate) => dayjs(rate.month).format('YYYY-MM') === formattedSelectedMonth,).sort((a, b) => dayjs(a.month).date() - dayjs(b.month).date());  
  
  const filteredAndSortedMilkEntries = milkEntries
    .filter((entry) =>dayjs(entry.month).format('YYYY-MM') === formattedSelectedMonth,).sort((a, b) => dayjs(a.month).date() - dayjs(b.month).date());

  useEffect(() => {
    localStorage.setItem('milkRates', JSON.stringify(milkRates));
    localStorage.setItem('milkEntries', JSON.stringify(milkEntries));
    localStorage.setItem(
      'filteredMilkRates',
      JSON.stringify(filteredAndSortedMilkRates),
    );
    localStorage.setItem(
      'filteredMilkEntries',
      JSON.stringify(filteredAndSortedMilkEntries),
    );
  }, [
    milkRates,
    milkEntries,
    filteredAndSortedMilkRates,
    filteredAndSortedMilkEntries,
  ]);

  // Month validation
  function validateRateFor(month) {
    const filteredValidate = milkRates.filter(
      (rate) => dayjs(rate.month).format('YYYY-MM') === month,
    );
    if (filteredValidate.length === 0) {
      Swal.fire({
        title: 'Milk Rate Not Found!',
        text: 'Please Enter Milk Rate',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Create',
        cancelButtonText: 'Cancel',
      }).then((result) => {
        if (result.isConfirmed) {
          setIsFormVisible(true);
        }
      });
    } else {
      console.log('Record found for selected month');
    }
  }

  //MILK ENTRY UPDATE
  const editQuantity = (entry) => {
    setEditingRowMonth(entry.id);
    setEditedData({
      milk_quantity: entry.milk_quantity,
      total_amount: entry.milk_quantity * milkRates[entry.milk_type],
    });
    console.log('Editing Row Data:', entry);
  };

  // UPDATE HANDLE
    const handleInputChangeForEdit = (e) => {
    const { name, value } = e.target;
    setEditedData((prevData) => ({
      ...prevData, [name]: value,
      total_amount: name === 'milk_quantity' ? value * milkRates : prevData.total_amount,
    }));
  };

   // UPDATE API
  const handleSave = async (entryId) => {
    const updatedEntry = { ...editedData };
    try {
      console.log('Updating Entry with:', updatedEntry);
      await axios.put(`http://localhost:3000/milkinfo/update/${entryId}`,updatedEntry,);

      setMilkEntries((prevEntries) =>prevEntries.map((entry) =>
        entry.id === entryId ? { ...entry, ...updatedEntry } : entry,),);

      Swal.fire('Success', 'Milk entry updated successfully!', 'success');
      setEditingRowMonth(null);
    } catch (error) {
      console.error('Error updating milk entry:', error);
      Swal.fire('Error','There was an error updating the milk entry.', 'error',);
    }
  };

  // ADD HANDLE
  const handleInputChangeForAdd = (e) => {
  const { name, value} = e.target;
  setMilkFormData((prevData) => {
    const updatedData = { ...prevData,[name]: value };
    if (updatedData.milk_quantity && updatedData.milk_type) {
      const milkTypeRate = milkRates[updatedData.milk_type] || 0;
      updatedData.total_amount = updatedData.milk_quantity * milkTypeRate;
    } else {
      updatedData.total_amount = 0;
    }    
    console.log('Updated Milk Form Data:', updatedData);

    return updatedData;
  });
};

  //ADD API
  const handleAddEntry = async (dateId) => {
    try {
      const milkrate_id = filteredAndSortedMilkRates.find((rate) => rate.id);
      const month = dateId; 
      if (!milkrate_id) {
        console.error('Milk Rate not found for the given dateId:', dateId);
        Swal.fire('Error', 'Milk Rate not found for the selected entry.', 'error');
        return;
      }
      const AddEntry = { ...milkFormData, customer_id, milkrate_id: milkrate_id.id, month };
      console.log('ADD Data Entry :', AddEntry);
      
    await axios.post(`http://localhost:3000/milkinfo/create/${customer_id}/${milkrate_id}`, AddEntry);

    setMilkEntries((prevEntries) =>
      prevEntries.map((date) =>
        date.id === dateId ? { ...date, ...AddEntry } : date
      )
    );
    Swal.fire('Success', 'Milk Entry Added Successfully!', 'success');
    setMilkFormData(null);
  } catch (error) {
    console.error('Error adding milk entry:', error);
    Swal.fire('Error', 'There was an error adding the milk entry.', 'error');
  }
  };

  const generateDatesForMonth = (month) => {
    const daysInMonth = dayjs(month).daysInMonth();
    const dates = Array.from({ length: daysInMonth }, (_, i) =>dayjs(month).date(i + 1).format('DD-MM-YYYY'),
    );
    return dates;
  };

  const dates = generateDatesForMonth(selectedMonth);

  function getEntriesForDate(date, filteredEntries) {
    return filteredEntries.filter((entry) => {const formattedEntryDate = dayjs(entry.month).format('DD-MM-YYYY');
      return formattedEntryDate === date;
    });
  }

  return (
    <>
      <div className='container mt-lg-5' style={{ marginTop: '5em', padding: '10px' }}>
        <div className='row justify-content-center mb-4'>
          <div className='mb-4 mt-5'>
            <button
              onClick={() => navigate('/customer-list')} className='btn btn-outline-primary btn-sm 'style={{ fontSize: '1rem', cursor: 'pointer'}} aria-label='Back to customer list'><FaArrowLeft /> Back
            </button>
          </div>
          <div className='col-md-4'>
            <table className='table table-bordered table-hover'>
              <thead>
                <tr className='table-secondary'>
                  <th>
                    <button
                      className='btn btn-outline dropdown-toggle'
                      id='dropdownMenuButton'
                      data-bs-toggle='dropdown'
                      aria-expanded='false'>
                      Year - Month
                    </button>
                    <ul
                      className='dropdown-menu'
                      aria-labelledby='dropdownMenuButton'>
                      {Array.from({ length: 12 }, (_, i) =>
                        dayjs().month(i).format('YYYY-MM'),
                      ).map((month) => (
                        <li key={month}>
                          <button
                            className='dropdown-item'
                            onClick={() => handleItemClick(month)}>
                            {month}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </th>
                  <th>Cow</th>
                  <th>Buffalo</th>
                  <th>Mix</th>
                  <th>Edit</th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedMilkRates.map((rate) => (
                  <tr className='text-center' key={rate.month}>
                    <td>
                      <strong>{rate.month}</strong>
                    </td>
                    <td>{rate.cow_rate}</td>
                    <td>{rate.buffalo_rate}</td>
                    <td>{rate.mix_rate}</td>
                    <td><button className="btn btn-outline-warning btn-sm"> Edit </button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {isFormVisible && (
          <div className='form-container'>
            <h4>Create Milk Rate</h4>

            <div className='form-group'>
              <label>Month</label>
              <input
                type='month'
                name='month'
                value={formData.month ? formData.month.slice(0, 7) : ''}
                onChange={handleChange}
                className='form-control'
              />
            </div>

            <div className='form-group'>
              <label>Cow Rate</label>
              <input
                type='number'
                name='cow_rate'
                value={formData.cow_rate}
                onChange={handleChange}
                className='form-control'
              />
            </div>

            <div className='form-group'>
              <label>Buffalo Rate</label>
              <input
                type='number'
                name='buffalo_rate'
                value={formData.buffalo_rate}
                onChange={handleChange}
                className='form-control'
              />
            </div>

            <div className='form-group'>
              <label>Mix Rate</label>
              <input
                type='number'
                name='mix_rate'
                value={formData.mix_rate}
                onChange={handleChange}
                className='form-control'
              />
            </div>

            <div className='p-2'>
              <button onClick={handleSubmit} className='btn btn-primary'>
                {' '}
                Create
              </button>
              <button
                onClick={() => setIsFormVisible(false)}
                className='btn btn-secondary ml-2 ms-5'>
                {' '}
                Cancel{' '}
              </button>
            </div>
          </div>
        )}

      <div className="container mt-lg-0">
      <h5 className='text-start'>Milk Entries for Selected Month {selectedMonth}</h5>
      <table className="table table-bordered table-hover">
        <thead className='table-secondary'>
          <tr className="text-center">
            <th>Date</th>
            <th>Day-Type</th>
            <th>Milk-Type</th>
            <th>Milk Quantity (Litres)</th>
            <th>Total Amount</th>
            <th>Edit</th>
            <th>Add</th>    
          </tr>
        </thead>

        <tbody className="text-center">
          {dates.map((date) => {
            const entriesForDate = getEntriesForDate(date, filteredAndSortedMilkEntries);
            // No data available for this date
            if (entriesForDate.length === 0) {
              return(
                <tr className="text-center table-warning" key={`${date}-no-entry`}>
                  {/* Date Input */}
                  <td> <input type="text" name="month" value={date} readOnly className="form-control text-center" style={{marginLeft:'0%'}}/></td>

                  {/* Daytype Dropdown */}
                  <td> {activeDate === date ? (
                      <select name="daytype" value={milkFormData.daytype || ""} onChange={handleInputChangeForAdd} className="form-control text-center" >
                        <option value="">Select Morning / Evening</option>
                        <option value="morning">morning</option>
                        <option value="evening">evening</option>
                      </select>
                    ) : (
                      <span>-</span>
                    )}
                  </td>

                  {/* Milk Type Dropdown */}
                  <td>
                    {activeDate === date ? (
                      <select name="milk_type" value={milkFormData.milk_type || ""} onChange={handleInputChangeForAdd} className="form-control text-center">
                        <option value="">Select Milk Type</option>
                        <option value="cow_milk">cow_milk</option>
                        <option value="buffalo_milk">buffalo_milk</option>
                        <option value="mix_milk">mix_milk</option>
                      </select>
                    ) : (
                      <span>-</span>
                    )}
                  </td>

                  {/* Milk Quantity Input */}
                  <td>
                    {activeDate === date ? (
                      <input type="text" name="milk_quantity" value={milkFormData.milk_quantity || ""} onChange={handleInputChangeForAdd} className="form-control text-center"/>
                    ) : (
                      <span>-</span>
                    )}
                  </td>

                  {/* Total Amount Display */}
                  <td className="text-center">
                    {activeDate === date && milkFormData.total_amount ? (
                      <span>{milkFormData.total_amount}</span>
                    ) : (
                      <span>-</span>
                    )}
                  </td>
                    <td><button className="btn btn-outline-warning" onClick={() => editQuantity()} > Edit </button></td>
                  {/* Buttons */}
                  <td>
                     {activeDate === date ? (
                      <button className="btn btn-success" onClick={() => {
                        handleAddEntry(date)
                        setActiveDate(null)
                      }}>Save
                      </button>
                    ) : (
                      <button type="button" className="btn btn-outline-info" onClick={() => setActiveDate(date)}> Add </button>
                    )}
                  </td>
                </tr>
              );
            }

            // Data exists for this date
             return entriesForDate.map((entry, entryIndex) => (
             <tr key={`${date}-${entry.id}-${entryIndex}`}>
             {entryIndex === 0 && (
             <td rowSpan={entriesForDate.length}>{date}</td>
             )}
              <td>{entry.daytype}</td>
              <td>{entry.milk_type}</td>
            
              <td>{editingRowMonth === entry.id ? (
                <input type="text" name="milk_quantity" value={editedData.milk_quantity || ""} onChange={handleInputChangeForEdit} className="form-control" />
              ) : (
                entry.milk_quantity
              )}
             </td>
           
              <td>{editingRowMonth === entry.id ? (
              <input type="number" name="total_amount" value={editedData.total_amount || ""} onChange={handleInputChangeForEdit} className="form-control" disabled/>
               ) : (
                entry.total_amount
               )}
              </td>
        
              <td>{editingRowMonth === entry.id ? (
               <button className="btn btn-success" onClick={() => handleSave(entry.id)} > Save </button>
               ) : (
                     <button className="btn btn-outline-warning" onClick={() => editQuantity(entry)} > Edit </button>
               )}
              </td>
              <td>{editingRowMonth === entry.id ? (
               <button className="btn btn-success" onClick={() => handleSave(entry.id)} > Save </button>
               ) : (
                     <button className="btn btn-outline-info" onClick={() => editQuantity(entry)} > Add </button>
               )}
              </td>
           </tr>
          ));
        })}
      </tbody>
    </table>
  </div>
</div>
</>
);
};

export default MilkEntryList;