import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";


const MilkEntryForm = ({ customer = { full_name: 'Unknown' } }) => {
  const [date, setDate] = useState(new Date());
  const [dataType, setDataType] = useState('Morning');
  const [milkType, setMilkType] = useState('Cow');
  const [rateType, setRateType] = useState('Cow Rate');
  const [milkQuantities, setMilkQuantities] = useState({ cow: '', buffalo: '', mix: '' });
  
  const navigate = useNavigate();

  // Example rates for each milk type
  const milkRates = {
    'Cow Rate': 30,
    'Buffalo Rate': 40,
    'Mix Rate': 35
  };

  const handleQuantityChange = (e) => {
    const { id, value } = e.target;
    setMilkQuantities({ ...milkQuantities, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Milk entry data:', { date, dataType, milkType, rateType, milkQuantities });
    alert('Milk entry submitted successfully!');
  };

  return (
    <div className="container mt-5 p-4 milk-entry-form" style={{ maxWidth: '800px', backgroundColor: '#FFF3E0', borderRadius: '8px', boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)' }}>
      <h4 className="text-center mb-4" style={{ color: '#A8934C', fontWeight: 'bold', textDecoration: 'underline' }}>Milk Entry for {customer.full_name}</h4>
      <form onSubmit={handleSubmit} className="p-3">
        
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Date</label>
            {/* <DatePicker selected={date} onChange={(date) => setDate(date)} className="form-control" /> */}
          </div>
          <div className="col-md-6">
            <label className="form-label">Data Type</label>
            <select className="form-select" value={dataType} onChange={(e) => setDataType(e.target.value)}>
              <option value="Morning">Morning</option>
              <option value="Evening">Evening</option>
            </select>
          </div>
        </div>
        
        <div className="row mb-3">
          <div className="col-md-6">
            <label className="form-label">Milk Type</label>
            <select className="form-select" value={milkType} onChange={(e) => setMilkType(e.target.value)}>
              <option value="Cow">Cow</option>
              <option value="Buffalo">Buffalo</option>
              <option value="Mix">Mix</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label">Rate Type</label>
            <select className="form-select" value={rateType} onChange={(e) => setRateType(e.target.value)}>
              <option value="Cow Rate">Cow Rate</option>
              <option value="Buffalo Rate">Buffalo Rate</option>
              <option value="Mix Rate">Mix Rate</option>
            </select>
          </div>
        </div>

        <h5 className="text-center mt-4 mb-3" style={{ color: '#A8934C' }}>Milk Quantities</h5>
        
        <div className="row mb-3">
          <div className="col-md-4">
            <label className="form-label">Cow Quantity</label>
            <input type="number" id="cow" className="form-control" value={milkQuantities.cow} onChange={handleQuantityChange} placeholder="0" />
          </div>
          <div className="col-md-4">
            <label className="form-label">Buffalo Quantity</label>
            <input type="number" id="buffalo" className="form-control" value={milkQuantities.buffalo} onChange={handleQuantityChange} placeholder="0" />
          </div>
          <div className="col-md-4">
            <label className="form-label">Mix Quantity</label>
            <input type="number" id="mix" className="form-control" value={milkQuantities.mix} onChange={handleQuantityChange} placeholder="0" />
          </div>
        </div>
        {/* Button */}
        <div className="d-flex justify-content-around mt-4">
          <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => navigate('/customer-list')} ><FaArrowLeft/> Back to Profile</button>
          <button type="submit" className="btn" style={{ backgroundColor: '#A8934C', color: '#FFF' }}>Submit</button>
          <button type='button' className='btn  btn-sm btn-outline-warning' onClick={() => navigate('/milk-list')} >Milk History <FaArrowRight/></button>
        </div>
      </form>
      
      <div className="mt-5">
        <h5 className="text-center mb-3" style={{ color: '#A8934C', fontWeight: 'bold', textDecoration: 'underline' }}>Summary</h5>
        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th scope="col">Type</th>
              <th scope="col">Quantity</th>
              <th scope='col'>Total Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Cow</td>
              <td>{milkQuantities.cow || 0}</td>
              <td>{(milkQuantities.cow || 0) * (milkRates[rateType] || 0)}</td>
            </tr>
            <tr>
              <td>Buffalo</td>
              <td>{milkQuantities.buffalo || 0}</td>
              <td>{(milkQuantities.buffalo || 0) * (milkRates[rateType] || 0)}</td>
            </tr>
            <tr>
              <td>Mix</td>
              <td>{milkQuantities.mix || 0}</td>
              <td>{(milkQuantities.mix || 0) * (milkRates[rateType] || 0)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MilkEntryForm;


// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import dayjs from 'dayjs';
// import { FaArrowLeft } from 'react-icons/fa';
// import { useNavigate, useParams } from 'react-router-dom';
// import Swal from 'sweetalert2';

// const MilkEntryList = () => {
//   const { customer_id,milkrate_id } = useParams();

//   const [selectedMonth, setSelectedMonth] = useState(() => {return localStorage.getItem('selectedMonth') || dayjs().format('YYYY-MM');});
//   const [formData, setFormData] = useState({month: '',cow_rate: '',buffalo_rate: '',mix_rate: '',});
//   const [isFormVisible, setIsFormVisible] = useState(false);
//   const initialMilkRates = JSON.parse(localStorage.getItem('milkRates') || '[]',);
//   const [milkRates, setMilkRates] = useState(initialMilkRates);
//   const initialMilkEntry = JSON.parse(localStorage.getItem('milkEntries') || '[]');
//   const [milkEntries, setMilkEntries] = useState(initialMilkEntry);
//   const [editingRowMonth, setEditingRowMonth] = useState({milk_quantity: '',total_amount: '',});
//   const [editedData, setEditedData] = useState([]);
//   const [milkFormData, setMilkFormData] = useState({month: "", daytype: "", milk_type: "", milk_quantity: "", total_amount: ""});
//   const [addData, setAddData] = useState([]);

//   const navigate = useNavigate();

//   //CREATE RATE API
//   const handleSubmit = async () => {
//     if (customer_id && formData) {
//       try {
//         console.log('CUSTOMER ID:', customer_id, 'FORM DATA:', formData);
//         const milkRateData = {
//           month: formData.month,
//           cow_rate: formData.cow_rate,
//           buffalo_rate: formData.buffalo_rate,
//           mix_rate: formData.mix_rate,
//         };
//         const response = await axios.post(
//           `http://localhost:3000/milkrate/createRate/${customer_id}`,
//           milkRateData,
//         );

//         console.log(
//           'Milk Rate created or updated successfully....!',
//           response.data,
//         );

//         if (response.data && response.data.milkRate) {
//           const newMilkRate = response.data.milkRate;

//           setMilkRates((prevRates) => {
//             const existingIndex = prevRates.findIndex(
//               (rate) => rate.month === newMilkRate.month,
//             );

//             if (existingIndex !== -1) {
//               const updatedRates = [...prevRates];
//               updatedRates[existingIndex] = newMilkRate;
//               return updatedRates;
//             } else {
//               return [...prevRates, newMilkRate];
//             }
//           });

//           const updatedMilkRates = [...milkRates, newMilkRate];
//           localStorage.setItem('milkRates', JSON.stringify(updatedMilkRates));

//           setIsFormVisible(false);
//           Swal.fire(
//             'Success',
//             'Milk Rate created or updated successfully.....!',
//             'success',
//           );
//         } else {
//           console.error('No milkRate found in response');
//           Swal.fire('Error', 'Failed to create or update milk rate.', 'error');
//         }
//       } catch (error) {
//         console.error('Error creating or updating milk rate:', error);
//         Swal.fire(
//           'Error',
//           'There was an error creating or updating the milk rate.',
//           'error',
//         );
//       }
//     } else {
//       console.log('Customer ID or Form Data is missing');
//       Swal.fire(
//         'Error',
//         'Customer ID or Form Data is missing. Please check the form.',
//         'error',
//       );
//     }
//   };

//   const handleChange = (e) => {
//     const month = e.target.value;
//     setSelectedMonth(month);
//     localStorage.setItem('selectedMonth', month);

//     const { name, value } = e.target;
//     if (name === 'month') {
//       const formattedMonth = dayjs(value).format('YYYY-MM'); // Format as YYYY-MM
//       const formattedDate = dayjs(formattedMonth)
//         .startOf('month')
//         .format('YYYY-MM-DD'); // Store as YYYY-MM-01

//       setFormData((prevState) => ({
//         ...prevState,
//         [name]: formattedDate,
//       }));
//     } else {
//       setFormData((prevState) => ({
//         ...prevState,
//         [name]: value,
//       }));
//     }
//   };

//   const handleItemClick = (item) => {
//     console.log(`You clicked on ${item}`);
//     setSelectedMonth(item);
//     validateRateFor(item);
//   };

//   useEffect(() => {
//     localStorage.setItem('selectedMonth', selectedMonth);
//   }, [selectedMonth]);

//   //FETCH RATE AND MILK DATA API
//   useEffect(() => {
//     const storedMilkRates = JSON.parse(
//       localStorage.getItem('milkRates') || '[]',
//     );
//     const storedMilkEntries = JSON.parse(
//       localStorage.getItem('milkInfo') || '[]',
//     );

//     if (storedMilkRates.length > 0) setMilkRates(storedMilkRates);
//     if (storedMilkEntries.length > 0) setMilkEntries(storedMilkEntries);

//     console.log('CustomerID In Fetch API', customer_id);
//     if (customer_id) {
//       axios
//         .get(`http://localhost:3000/milkrate/viewByCustomerId/${customer_id}`)
//         .then((response) => {
//           const fetchedMilkRates = response.data;
//           setMilkRates(fetchedMilkRates);
//           localStorage.setItem('milkRates', JSON.stringify(fetchedMilkRates));
//         })
//         .catch((error) => {
//           console.error('Error fetching milk rate data:', error);
//           if (error.response) {
//             console.error('Response error:', error.response.data);
//           } else if (error.request) {
//             console.error('No response received:', error.request);
//           } else {
//             console.error('Request setup error:', error.message);
//           }
//         });

//       axios
//         .get(`http://localhost:3000/milkinfo/view/${customer_id}`)
//         .then((response) => {
//           const fetchedMilkEntries = response.data;
//           setMilkEntries(fetchedMilkEntries);
//           localStorage.setItem(
//             'milkEntries',
//             JSON.stringify(fetchedMilkEntries),
//           );
//         })
//         .catch((error) => {
//           console.error('Error fetching milk entries:', error);
//           if (error.response) {
//             console.error('Response error:', error.response.data);
//           } else if (error.request) {
//             console.error('No response received:', error.request);
//           } else {
//             console.error('Request setup error:', error.message);
//           }
//         });
//     }
//   }, [customer_id]);

//   const formattedSelectedMonth = dayjs(selectedMonth, 'YYYY-MM').format(
//     'YYYY-MM',
//   );

//   const filteredAndSortedMilkRates = milkRates
//     .filter((rate) => dayjs(rate.month).format('YYYY-MM') === formattedSelectedMonth,).sort((a, b) => dayjs(a.month).date() - dayjs(b.month).date());

//   const filteredAndSortedMilkEntries = milkEntries
//     .filter((entry) =>dayjs(entry.month).format('YYYY-MM') === formattedSelectedMonth,).sort((a, b) => dayjs(a.month).date() - dayjs(b.month).date());

//   useEffect(() => {
//     localStorage.setItem('milkRates', JSON.stringify(milkRates));
//     localStorage.setItem('milkEntries', JSON.stringify(milkEntries));
//     localStorage.setItem(
//       'filteredMilkRates',
//       JSON.stringify(filteredAndSortedMilkRates),
//     );
//     localStorage.setItem(
//       'filteredMilkEntries',
//       JSON.stringify(filteredAndSortedMilkEntries),
//     );
//   }, [
//     milkRates,
//     milkEntries,
//     filteredAndSortedMilkRates,
//     filteredAndSortedMilkEntries,
//   ]);

//   // Month validation
//   function validateRateFor(month) {
//     const filteredValidate = milkRates.filter(
//       (rate) => dayjs(rate.month).format('YYYY-MM') === month,
//     );
//     if (filteredValidate.length === 0) {
//       Swal.fire({
//         title: 'Milk Rate Not Found!',
//         text: 'Please Enter Milk Rate',
//         icon: 'warning',
//         showCancelButton: true,
//         confirmButtonText: 'Create',
//         cancelButtonText: 'Cancel',
//       }).then((result) => {
//         if (result.isConfirmed) {
//           setIsFormVisible(true);
//         }
//       });
//     } else {
//       console.log('Record found for selected month');
//     }
//   }

//   //MILK ENTRY UPDATE
//   const editQuantity = (entry) => {
//     setEditingRowMonth(entry.id);
//     setEditedData({
//       milk_quantity: entry.milk_quantity,
//       total_amount: entry.milk_quantity * milkRates[entry.milk_type],
//     });
//     console.log('Editing Row Data:', entry);
//   };

//   // Handle input change
  // const handleInputChange = (e) => {
  //   const { name, value } = e.target;
  //   setEditedData((prevData) => ({
  //     ...prevData,
  //     [name]: value,
  //     total_amount:
  //       name === 'milk_quantity' ? value * milkRates : prevData.total_amount,
  //   }));
  // };

//   // UPDATE API
//   const handleSave = async (entryId) => {
//     const updatedEntry = { ...editedData };
//     try {
//       console.log('Updating Entry with:', updatedEntry);
//       await axios.put(`http://localhost:3000/milkinfo/update/${entryId}`,updatedEntry,);

//       setMilkEntries((prevEntries) =>prevEntries.map((entry) =>
//         entry.id === entryId ? { ...entry, ...updatedEntry } : entry,),);

//       Swal.fire('Success', 'Milk entry updated successfully!', 'success');
//       setEditingRowMonth(null);
//     } catch (error) {
//       console.error('Error updating milk entry:', error);
//       Swal.fire('Error','There was an error updating the milk entry.', 'error',);
//     }
//   };

//   //ADD API
//   const handleAddEntry = async (entryId) => {
//     const AddEntry = { ...addData };
//     try {
//       console.log('Add Entry :', AddEntry);
//       await axios.post(`http://localhost:3000/milkinfo/create/${customer_id}/${milkrate_id}`, AddEntry,);

//       setMilkEntries((prevEntries) =>
//         prevEntries.map((entry) =>
//           entry.id === entryId ? { ...entry, ...AddEntry } : entry,
//         ),
//       );
//       Swal.fire('Success', 'Milk Entry ADD Successfully !', 'success');
//       setEditingRowMonth(null);
//     } catch (error) {
//       console.error('Milk Entry Occure Error', error);
//       Swal.fire('Error','There was an Error Occure Milk Entry.','error',);
//     }
//   };

//   const generateDatesForMonth = (month) => {
//     const daysInMonth = dayjs(month).daysInMonth();
//     const dates = Array.from({ length: daysInMonth }, (_, i) =>dayjs(month).date(i + 1).format('DD-MM-YYYY'),
//     );
//     return dates;
//   };

//   const dates = generateDatesForMonth(selectedMonth);

//   function getEntriesForDate(date, filteredEntries) {
//     return filteredEntries.filter((entry) => {const formattedEntryDate = dayjs(entry.month).format('DD-MM-YYYY');
//       return formattedEntryDate === date;
//     });
//   }

//   return (
//     <>
//       <div className='container mt-lg-5' style={{ marginTop: '5em', padding: '10px' }}>
//         <div className='row justify-content-center mb-4'>
//           <div className='mb-4 mt-5'>
//             <button
//               onClick={() => navigate('/customer-list')}
//               className='btn btn-outline-primary btn-sm'
//               style={{ fontSize: '1rem', cursor: 'pointer' }}
//               aria-label='Back to customer list'>
//               <FaArrowLeft /> Back
//             </button>
//           </div>
//           <div className='col-md-3'>
//             <table className='table table-bordered table-hover'>
//               <thead>
//                 <tr>
//                   <th>
//                     <button
//                       className='btn btn-outline dropdown-toggle'
//                       id='dropdownMenuButton'
//                       data-bs-toggle='dropdown'
//                       aria-expanded='false'>
//                       Year - Month
//                     </button>
//                     <ul
//                       className='dropdown-menu'
//                       aria-labelledby='dropdownMenuButton'>
//                       {Array.from({ length: 12 }, (_, i) =>
//                         dayjs().month(i).format('YYYY-MM'),
//                       ).map((month) => (
//                         <li key={month}>
//                           <button
//                             className='dropdown-item'
//                             onClick={() => handleItemClick(month)}>
//                             {month}
//                           </button>
//                         </li>
//                       ))}
//                     </ul>
//                   </th>
//                   <th>Cow</th>
//                   <th>Buffalo</th>
//                   <th>Mix</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredAndSortedMilkRates.map((rate) => (
//                   <tr key={rate.month}>
//                     <td>
//                       <strong>{rate.month}</strong>
//                     </td>
//                     <td>{rate.cow_rate}</td>
//                     <td>{rate.buffalo_rate}</td>
//                     <td>{rate.mix_rate}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//           {/* <div className="d-flex justify-content-center">
//           {milkRates.some(rate => rate.month === selectedMonth) ? (
//             <button className='btn btn-primary' style={{ width: '60px' }}>Edit</button>
//           ) : <button className='btn btn-success' style={{ width: '60px' }}>Save</button>}
//           </div> */}
//         </div>

//         {isFormVisible && (
//           <div className='form-container'>
//             <h4>Create Milk Rate</h4>

//             <div className='form-group'>
//               <label>Month</label>
//               <input
//                 type='month'
//                 name='month'
//                 value={formData.month ? formData.month.slice(0, 7) : ''}
//                 onChange={handleChange}
//                 className='form-control'
//               />
//             </div>

//             <div className='form-group'>
//               <label>Cow Rate</label>
//               <input
//                 type='number'
//                 name='cow_rate'
//                 value={formData.cow_rate}
//                 onChange={handleChange}
//                 className='form-control'
//               />
//             </div>

//             <div className='form-group'>
//               <label>Buffalo Rate</label>
//               <input
//                 type='number'
//                 name='buffalo_rate'
//                 value={formData.buffalo_rate}
//                 onChange={handleChange}
//                 className='form-control'
//               />
//             </div>

//             <div className='form-group'>
//               <label>Mix Rate</label>
//               <input
//                 type='number'
//                 name='mix_rate'
//                 value={formData.mix_rate}
//                 onChange={handleChange}
//                 className='form-control'
//               />
//             </div>

//             <div className='p-2'>
//               <button onClick={handleSubmit} className='btn btn-primary'>
//                 {' '}
//                 Create
//               </button>
//               <button
//                 onClick={() => setIsFormVisible(false)}
//                 className='btn btn-secondary ml-2 ms-5'>
//                 {' '}
//                 Cancel{' '}
//               </button>
//             </div>
//           </div>
//         )}

//         <div className='container mt-lg-0'>
//           <h4>Milk Entries for {formattedSelectedMonth}</h4>
//           <table className='table table-bordered table-hover'>
//             <thead>
//               <tr className='text-center'>
//                 <th>Date</th>
                
//               <th>
//                 <div className="dropdown">
//                   <button className="btn btn-outline dropdown-toggle" id="dayTypeDropdown" data-bs-toggle="dropdown" aria-expanded="false"><b>Day-Type</b></button>
//                   <ul className="dropdown-menu" aria-labelledby="dayTypeDropdown">
//                   <li><a className="dropdown-item" href="#">morning</a></li>
//                   <li><a className="dropdown-item" href="#">evening</a></li>
//                   </ul>
//                 </div>
//               </th>
                
//               <th>
//                 <div className="dropdown">
//                  <button className="btn btn-outline dropdown-toggle" id="milkTypeDropdown" data-bs-toggle="dropdown" aria-expanded="false"><b>Milk-Type</b>
//                  </button>
//                   <ul className="dropdown-menu" aria-labelledby="milkTypeDropdown">
//                   <li><a className="dropdown-item" href="#">cow_milk</a></li>
//                   <li><a className="dropdown-item" href="#">buffalo_milk</a></li>
//                   <li><a className="dropdown-item" href="#">mix_milk</a></li>
//                   </ul>
//                   </div>
//               </th>
                
//               <th>
//                 <div className="dropdown">
//                  <button className="btn btn-outline dropdown-toggle" type="button" id="milkQuantityDropdown" data-bs-toggle="dropdown" aria-expanded="false">
//                  <b>Milk Quantity (Litres)</b>
//                  </button>
//                  <div className="dropdown-menu p-3" aria-labelledby="milkQuantityDropdown">
//                  <input type="number" className="form-control" placeholder="Enter Milk" aria-label="Enter milk quantity"/>
//                  </div>
//                  </div>
//               </th>

//               <th>Total Amount</th>
//               <th>Edit</th>
//               </tr>
//             </thead>

//             <tbody className='text-center'>
//               {dates.map((date, index) => {
//                 const entriesForDate = getEntriesForDate(date,filteredAndSortedMilkEntries);

//                 return entriesForDate.length === 0 ? (
//                   <tr className='text-center' key={`${date}-no-entry`}>
//                     <td rowSpan='1'>{date}</td>
//                     <td className='text-center' colSpan='4'></td>
//                     <td onClick={()=>handleAddEntry()}><button type="button" class="btn btn-outline-info">Add</button></td>
//                   </tr>
//                 ) : (
//                   entriesForDate.map((entry, entryIndex) => (
//                     <tr key={`${date}-${entry.id}-${entryIndex}`}>
//                       {entryIndex === 0 && (
//                         <td rowSpan={entriesForDate.length}>{date}</td>
//                       )}
//                       <td>{entry.daytype}</td>
//                       <td>{entry.milk_type}</td>
//                       <td>
//                         {editingRowMonth === entry.id ? (
//                           <input type='number' name='milk_quantity' value={editedData.milk_quantity} onChange={handleInputChange} className='form-control' />
//                         ) : (
//                           entry.milk_quantity
//                         )}
//                       </td>
//                       <td>
//                         {editingRowMonth === entry.id ? (
//                           <input type='number' name='total_amount' value={editedData.total_amount} onChange={handleInputChange} className='form-control'
//                             disabled/>
//                         ) : (
//                           entry.total_amount
//                         )}
//                       </td>
//                       <td>
//                         {editingRowMonth === entry.id ? (
//                           <button className='btn btn-success' onClick={() => handleSave(entry.id)}>{' '} Save{' '}
//                           </button>
//                         ) : (
//                           <button className='btn btn-outline-warning' onClick={() => editQuantity(entry)}> {' '} Edit{' '}
//                           </button>
//                         )}
//                       </td>
//                     </tr>
//                   ))
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </>
//   );
// };

// export default MilkEntryList;
