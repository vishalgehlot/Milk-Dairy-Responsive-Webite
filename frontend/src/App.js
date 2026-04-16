import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Footer from './components/Footer';
import Contact from './components/Contact';

import Signup from './user/SignUp';
import SignIn from './user/SignIn';

import CustomerForm from './customer/CustomerForm';
import CustomerList from './customer/CustomerList';
import CustomerProfile from './customer/CustomerProfile';

import MilkEntryForm from './milk/MilkEntryForm';
import MilkRateForm from './rate/MilkRate';
import MilkEntryList from './milk/MilkEntryList';


export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const handleSelectCustomer = (customer_id) => {
    setSelectedCustomer(customer_id)
    navigate('/customer-profile');  
  };

  return (
    <div>
      <Header onSearch={setSearchTerm} />
      <main>
        <Routes>
          {/* General Pages */}
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path="/contact" element={<Footer/>}/>

          {/* User SignUp / Login  */}
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/signin' element={<SignIn/>}/>

          {/* Customer Management */}
          <Route path="/add-customer" element={<CustomerForm/>}/>
          <Route path="/customer-list" element={<CustomerList searchTerm={searchTerm} onSelectCustomer={handleSelectCustomer}/>}/>
          <Route path="/customer-profile" element={<CustomerProfile customer_id={selectedCustomer}/>}/>

          {/* Milk Management */}
          <Route path='/milk-entry' element={<MilkEntryForm/>}/>
          <Route path='/milk-list/:customer_id' element={<MilkEntryList customer_id={selectedCustomer}/>}/>


          {/* Rate Management */}
          <Route path='/rate' element={<MilkRateForm milkrate={selectedCustomer}/>}/>
        </Routes>
      </main>
    </div>
  );
}
