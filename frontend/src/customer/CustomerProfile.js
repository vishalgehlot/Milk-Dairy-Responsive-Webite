import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const CustomerProfile = ({ customer_id }) => {
  const [customerDetails, setCustomerDetails] = useState({ full_name: '', email: '', phone_number: '', age: '', address: '', advance_money: '' });
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {    
    if (customer_id) {
      const fetchCustomerDetails = async () => {
        try {
          console.log('Before Fetched The Record');
          const response = await axios.get(`http://localhost:3000/customers/viewById/${customer_id}`);
          console.log('After Fetched The Record');
          if (response.status === 200) {
            console.log('Customer Data Fetched:', response.data.customer);
            setCustomerDetails(response.data.customer);
            localStorage.setItem('Current-Customer', JSON.stringify(response.data.customer)); 
          } else {
            console.error("Error fetching customer data.");
          }
        } catch (error) {
          console.error('Error fetching customer details:', error);
        }
      };
      fetchCustomerDetails();
    }
  }, [customer_id]);

  useEffect(() => {
      localStorage.setItem('Customer Stored', JSON.stringify(setCustomerDetails));
  },[customerDetails])

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = async () => {
    try {
      const response = await axios.put(`http://localhost:3000/customers/update/${customer_id}`, customerDetails);
      const updatedData = response.data.data;
      setCustomerDetails(updatedData);
      setIsEditing(false);
      console.log("Updated Successfully! Customer Data:", updatedData);
      Swal.fire({
        title: 'Success!',
        text: 'Customer details updated successfully',
        icon: 'success',
        confirmButtonText: 'OK',
        timer: 1500,
        showConfirmButton: false,
        background: '#A8934C',
        confirmButtonColor: '#A8934C',
      });
    } catch (error) {
      console.error('Error updating customer details:', error);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to update customer details. Please try again.',
        icon: 'error',
        confirmButtonText: 'OK',
        confirmButtonColor: '#A8934C',
      });
    }
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setCustomerDetails({ ...customerDetails, [id]: value });
  };


  return (
    <div className='container p-4' style={{ marginTop: '10%', maxWidth: '600px', backgroundColor: '#FFF3E0', borderRadius: '8px', boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)' }}>
      <div className="d-flex align-items-center">
        <button onClick={() => navigate('/customer-list')} className="btn btn-outline-dark btn-sm" style={{color: '#A8934C', fontSize: '1rem', cursor:'pointer' }}aria-label="Back to customer list"><FaArrowLeft />
        </button>
        <h4 className="text-center w-100 mb-4" style={{ color: '#A8934C', fontWeight: 'bold', textDecoration: 'underline' }}>
          Customer Profile
        </h4>
      </div>
      <div className="d-flex align-items-center justify-content-around">
        <img
          className="rounded-circle w-25 h-25 me-3"
          style={{ width: '50px', height: '50px' }}
          src="https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg"
          alt="Profile"
        />
      </div>
      <form className='customer-profile-form p-3'>
        <div className='mb-3'>
          <label htmlFor='full_name' className='form-label' style={{ color: '#333' }}> Full Name </label>
          <input type='text' id='full_name' className='form-control' value={customerDetails.full_name}
            onChange={handleInputChange} readOnly={!isEditing} style={{ backgroundColor: isEditing ? '#FFF8E1' : '#FFF', border: '1px solid #A8934C' }} />
        </div>
        <div className='mb-3'>
          <label htmlFor='email' className='form-label' style={{ color: '#333' }}> Email </label>
          <input type='email' id='email' className='form-control' value={customerDetails.email}
            onChange={handleInputChange} readOnly={!isEditing} style={{ backgroundColor: isEditing ? '#FFF8E1' : '#FFF', border: '1px solid #A8934C' }} />
        </div>
        <div className='mb-3'>
          <label htmlFor='phone_number' className='form-label' style={{ color: '#333' }}> Phone Number </label>
          <input type='tel' id='phone_number' className='form-control' value={customerDetails.phone_number}
            onChange={handleInputChange} readOnly={!isEditing} style={{ backgroundColor: isEditing ? '#FFF8E1' : '#FFF', border: '1px solid #A8934C' }} />
        </div>
        <div className='mb-3'>
          <label htmlFor='age' className='form-label' style={{ color: '#333' }}> Age </label>
          <input type='number' id='age' className='form-control' value={customerDetails.age}
            onChange={handleInputChange} readOnly={!isEditing} style={{ backgroundColor: isEditing ? '#FFF8E1' : '#FFF', border: '1px solid #A8934C' }} />
        </div>
        <div className='mb-3'>
          <label htmlFor='address' className='form-label' style={{ color: '#333' }}> Address </label>
          <input type='text' id='address' className='form-control' value={customerDetails.address}
            onChange={handleInputChange} readOnly={!isEditing} style={{ backgroundColor: isEditing ? '#FFF8E1' : '#FFF', border: '1px solid #A8934C' }} />
        </div>
        <div className='mb-3'>
          <label htmlFor='advance_money' className='form-label' style={{ color: '#333' }}> Advance Money </label>
          <input type='number' id='advance_money' className='form-control' value={customerDetails.advance_money}
            onChange={handleInputChange} readOnly={!isEditing} style={{ backgroundColor: isEditing ? '#FFF8E1' : '#FFF', border: '1px solid #A8934C' }} />
        </div>
      </form>
      <div className='d-flex justify-content-around mt-4'>
        {isEditing ? (
          <button className='btn btn-success' onClick={handleSaveClick} style={{ width: '60px' }}> Save </button>
        ) : (
          <button className='btn' onClick={handleEditClick} style={{ backgroundColor: '#A8934C', color: '#FFF', width: '60px' }}> Edit </button>
        )}
        <button className='btn btn-outline-primary' onClick={() => navigate('/rate')} style={{ width: '60px' }}>Rate </button>
        <button className='btn btn-outline-warning' onClick={() => navigate('/milk-list')} style={{ width: '131px'}}> Milk History <FaArrowRight/></button>
      </div>
    </div>
  );
};

export default CustomerProfile;
