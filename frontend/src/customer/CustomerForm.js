import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import axios from 'axios';


const CustomerForm = () => {
  const [formData, setFormData] = useState({fullName: '',
email: '',phoneNumber: '',age: '',address: '',advanceMoney: '',startDate: '',});

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Function to validate the form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName) newErrors.fullName = "Full Name is Required";

    const emailRegex = /\S+@\S+\.\S+/;
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.phoneNumber) {
      newErrors.phoneNumber = "Phone Number is required";
    } else if (formData.phoneNumber.length !== 10) {
      newErrors.phoneNumber = "Phone Number must be 10 digits";
    }

    const ageValue = parseInt(formData.age, 10);
    if (!formData.age) {
      newErrors.age = "Age is required";
    } else if (isNaN(ageValue) || ageValue < 18) {
      newErrors.age = "Age must be a number and at least 18";
    }

    if (!formData.address) newErrors.address = "Address is required";

    const advanceValue = parseFloat(formData.advanceMoney);
    if (formData.advanceMoney === '' || isNaN(advanceValue) || advanceValue < 0) {
      newErrors.advanceMoney = "Advance Money is required and must be a valid number";
    }

    if (!formData.startDate) newErrors.startDate = "Start Date is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Function to handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  // Function to handle form submission
  const formSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      const response = await axios.post('http://localhost:3000/customers/add', {
        full_name: formData.fullName,
        email: formData.email,
        phone_number: formData.phoneNumber,
        age: formData.age,
        address: formData.address,
        advance_money: formData.advanceMoney,
        start_date: formData.startDate,
      });

      if (response.status === 200) {
        Swal.fire({
          title: 'New Customer Added!',
          icon: 'success',
          confirmButtonText: 'OK',
          background: '#A8934C',
          confirmButtonColor: '#A8934C',
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          localStorage.setItem('customerFormData', JSON.stringify(formData));

          document.cookie = `customerFormData=${JSON.stringify(formData)}; expires=${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString()}; path=/`;

        navigate('/customer-list');
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Customer addition failed",
          text: response.data.message || "Unexpected error occurred.",
        });
      }
    } catch (error) {
      console.error('Axios Error:', error);
      if (error.response && error.response.status === 500) {
        Swal.fire({
          icon: "error",
          title: "Internal Server Error",
          text: "Please check the server or contact support.",
        });
      } else if (error.response && error.response.status === 400) {
        Swal.fire({
          icon: "error",
          title: "Validation Error",
          text: error.response.data.message || "Please ensure all fields are correctly filled.",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Request Error",
          text: "Something went wrong. Check your network connection.",
        });
      }
    }
  };

  return (
  <div
    id="add-customer"
    className="container p-4 form-select-sm"
    style={{
      marginTop: "10%",
      maxWidth: "600px",
      background: "linear-gradient(to bottom, #A8934C 10%, #007bff 100%)",
      borderRadius: "10px",
      boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
      color: "white",
      padding: "30px",
    }}
  >
    <h4
      className="text-center mb-4"
      style={{
        fontWeight: "bold",
        textDecoration: "underline",
        fontSize: "24px",
      }}
    >
      Add New Customer
    </h4>
    <form
      className="p-4 mx-auto shadow-lg rounded"
      style={{
        maxWidth: "500px",
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
      }}
      onSubmit={formSubmit}
    >
      {/* Form fields with validation messages */}
      <div className="form-group mb-3">
        <label htmlFor="fullName" style={{ color: "#333", fontWeight: "bold" }}>
          Full Name
        </label>
        <input
          type="text"
          className="form-control"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          required
          style={{ borderColor: "#007BFF", borderRadius: "5px" }}
        />
        {errors.fullName && (
          <small className="text-danger">{errors.fullName}</small>
        )}
      </div>

      <div className="form-group mb-3">
        <label htmlFor="email" style={{ color: "#333", fontWeight: "bold" }}>
          Email
        </label>
        <input
          type="email"
          className="form-control"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{ borderColor: "#007BFF", borderRadius: "5px" }}
        />
        {errors.email && (
          <small className="text-danger">{errors.email}</small>
        )}
      </div>

      <div className="form-group mb-3">
        <label
          htmlFor="phoneNumber"
          style={{ color: "#333", fontWeight: "bold" }}
        >
          Phone Number
        </label>
        <input
          type="text"
          className="form-control"
          id="phoneNumber"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
          style={{ borderColor: "#007BFF", borderRadius: "5px" }}
        />
        {errors.phoneNumber && (
          <small className="text-danger">{errors.phoneNumber}</small>
        )}
      </div>

      <div className="form-group mb-3">
        <label htmlFor="age" style={{ color: "#333", fontWeight: "bold" }}>
          Age
        </label>
        <input
          type="text"
          className="form-control"
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          required
          style={{ borderColor: "#007BFF", borderRadius: "5px" }}
        />
        {errors.age && <small className="text-danger">{errors.age}</small>}
      </div>

      <div className="form-group mb-3">
        <label htmlFor="address" style={{ color: "#333", fontWeight: "bold" }}>
          Address
        </label>
        <input
          type="text"
          className="form-control"
          id="address"
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
          style={{ borderColor: "#007BFF", borderRadius: "5px" }}
        />
        {errors.address && (
          <small className="text-danger">{errors.address}</small>
        )}
      </div>

      <div className="form-group mb-3">
        <label
          htmlFor="advanceMoney"
          style={{ color: "#333", fontWeight: "bold" }}
        >
          Advance Money
        </label>
        <input
          type="text"
          className="form-control"
          id="advanceMoney"
          name="advanceMoney"
          value={formData.advanceMoney}
          onChange={handleChange}
          required
          style={{ borderColor: "#007BFF", borderRadius: "5px" }}
        />
        {errors.advanceMoney && (
          <small className="text-danger">{errors.advanceMoney}</small>
        )}
      </div>

      <div className="form-group mb-3">
        <label
          htmlFor="startDate"
          style={{ color: "#333", fontWeight: "bold" }}
        >
          Start Date
        </label>
        <input
          type="date"
          className="form-control"
          id="startDate"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          required
          style={{ borderColor: "#007BFF", borderRadius: "5px" }}
        />
        {errors.startDate && (
          <small className="text-danger">{errors.startDate}</small>
        )}
      </div>

      <div className="d-flex justify-content-around mt-4">
        <button
          type="submit"
          className="btn"
          style={{
            background: "linear-gradient(to bottom, #A8934C 10%, #007bff 100%)",
            color: "#FFF",
            width: "150px",
            fontWeight: "bold",
            borderRadius: "5px",
          }}
        >
          Create
        </button>
      </div>
    </form>
  </div>
);

};

export default CustomerForm;

