import axios from 'axios';
import Swal from 'sweetalert2';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CustomerList = ({ searchTerm, onSelectCustomer }) => {
  const [customers, setCustomers] = useState([]);
  const navigate = useNavigate();

  const filteredCustomers = customers.filter(customer =>
    customer.full_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await fetch('http://localhost:3000/customers/view');
      const data = await response.json();
      console.log('API Response:', data);

      if (data && data['View All Customers'] && Array.isArray(data['View All Customers'])) {
        setCustomers(data['View All Customers']);
      } else {
        console.error('Expected an array but got:', data);
      }
    } catch (error) {
      console.error('Error fetching customers:', error);
    }
  };


const deleteRecord = async (customer) => {
  Swal.fire({
    title: `Are you sure you want to delete ${customer.full_name}?`,
    text: "This action cannot be undone.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, delete it!'
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        const response = await axios.delete(`http://localhost:3000/customers/remove/${customer.customer_id}`);
        console.log("Deleted customer data:", response.data);

        if (response.status === 200) {
          setCustomers(prevCustomers => prevCustomers.filter(c => c.customer_id !== customer.customer_id));
          Swal.fire(
            'Deleted!',
            `${customer.full_name} has been deleted.`,
            'success'
          );
        } else {
          Swal.fire(
            'Error!',
            'Failed to delete customer.',
            'error'
          );
        }
      } catch (error) {
        console.error('Error deleting customer:', error);
        Swal.fire(
          'Error!',
          'There was an issue deleting the customer.',
          'error'
        );
      }
    }
  });
};
  const handleCustomerClick = (customer) => {
    onSelectCustomer(customer);
    navigate('/customer-profile');
  };
   

  const handleCustomerClick1 = (customer) => {
    onSelectCustomer(customer);
    navigate(`/milk-list/${customer.customer_id}`);
};


  return (
    <div style={{  marginTop: '10%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className="customer-list p-3" style={{ maxWidth: '100%', width: '100%' }}>
        <h3 className="underline text-center mb-4">Customer List</h3>
        {filteredCustomers.length > 0 ? (
          filteredCustomers.map((customer, index) => (
            <div
              key={index}
              className="d-flex justify-content-between align-items-center p-2 mb-2 rounded"
              style={{ cursor: 'pointer', backgroundColor: '#A8934C' }}>
              <div className="d-flex align-items-center">
                <img
                 onClick={() => handleCustomerClick(customer)} className="rounded-circle me-3"
                  style={{ width: '50px', height: '50px' }}
                  src="https://t4.ftcdn.net/jpg/02/29/75/83/360_F_229758328_7x8jwCwjtBMmC6rgFzLFhZoEpLobB6L8.jpg"
                  alt="Profile"
                />
                 <h6 className="mb-0" onClick={() => handleCustomerClick1(customer)}>{customer.full_name}</h6>

              </div>
              <button onClick={(e) => { e.stopPropagation(); deleteRecord(customer); }} className="btn btn-danger btn-sm">Delete</button>
            </div>
          ))
        ) : (
          <div>No customers found.</div>
        )}
      </div>
    </div>
  );
};

export default CustomerList;

