import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const MilkRateForm = () => {
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const [data, setData] = useState({
    month: '',
    cow_rate: '',
    buffalo_rate: '',
    mix_rate: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post(`http://localhost:3000/milkrate/createRate`, data)
      .then(response => {
        console.log('CREATE SUCCESSFULLY!', response.data);                 
        setMessage("Rates created successfully!");
        navigate('/milk-list')
      })
      .catch(error => console.error("Error creating rate data:", error));
  };

  return (
    <div className="container" style={{ marginTop: '10%' }}>
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <div className="shadow-lg p-3 mb-5 bg-white rounded">
            <h4 className="text-center mb-4">Milk Rate Form</h4>
            {message && <div className="alert alert-success">{message}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Month</label>
                <input
                  type="month"
                  name="month"
                  value={data.month}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Cow Rate</label>
                <input
                  type="number"
                  name="cow_rate"
                  value={data.cow_rate}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Buffalo Rate</label>
                <input
                  type="number"
                  name="buffalo_rate"
                  value={data.buffalo_rate}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Mix Rate</label>
                <input
                  type="number"
                  name="mix_rate"
                  value={data.mix_rate}
                  onChange={handleChange}
                  className="form-control"
                />
              </div>
              <button type="submit" className="btn btn-primary w-100" onClick={()=>handleSubmit() }>
                Create Rate
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MilkRateForm;
