import React from 'react';
import { FaUser } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Header = ({ onSearch }) => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return (
    <>
      <header id="site-header" style={{ backgroundColor: "#A8934C" }}>
        <nav className="navbar navbar-expand-lg navbar-light p-2 fixed-top" style={{ backgroundColor: '#A8934C' }}>
          <div className="container">
            <div className="d-flex align-items-center">
              {/* Logo */}
              <div className="w-10 h-2">
                <img
                  style={{ borderRadius: '50%', width: '70px', height: '70px' }}
                  src="https://media.istockphoto.com/id/877148948/vector/vector-milk-illustration.jpg?s=612x612&w=0&k=20&c=8uQIQUhjnhbKudBJo5eL1bu_6IMQtZmYEEB1wiyo3kc="
                  alt="Diary-App"
                />
              </div>
            </div>

            {/* Toggle Button */}
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* Searchbar */}
            {/* <div className="d-flex mt-2" style={{ marginLeft: '5px' }}>
              <input
                className="input ps-2"
                type="search"
                placeholder="Enter Customer Name..."
                onChange={(e) => onSearch(e.target.value)}
              />
              <button className="btn btn-primary rounded-0 btn-outline-light">Search</button>
            </div> */}

            {/* Navbar Links */}
            <div className="m-2 collapse navbar-collapse " id="navbarSupportedContent">
              <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fs-5">
                <li className="nav-item">
                  <a className="nav-link active" href="#" onClick={() => navigate("/")}>Home</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#about" onClick={() => navigate("/")}>About</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href='#services' onClick={() => navigate("/")}>Services</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" onClick={() => navigate("/add-customer")}>NewCustomer</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" onClick={() => navigate("/customer-list")}>CustomerList</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#contact" onClick={() => navigate("/")}>Contact </a>
                </li>
              </ul>

              {/* Profile/Sign-In */}
              {isLoggedIn === "true" ? (
                <div className="d-flex">
                  <FaUser className="text-white fs-5 m-1" style={{ cursor: 'pointer' }} onClick={() => navigate("/userprofile")} />
                  <p className="text-white fs-4 m-2">Admin Profile</p>
                </div>
              ) : (
                <div className="text-white float-start m-2 ms-0">
                  <span className="border rounded btn btn-outline-primary" onClick={() => navigate("/signin")}>Sign in</span>
                  <span className="border rounded ms-2 btn btn-primary" onClick={() => navigate("/signup")}>Sign up</span>
                </div>
              )}
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Header;
