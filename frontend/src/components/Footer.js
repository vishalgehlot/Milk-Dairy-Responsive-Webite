import React from 'react'
import { FaLink, FaMapMarkerAlt, FaUser, FaEnvelope } from 'react-icons/fa';
import { IoCall } from "react-icons/io5";
import 'font-awesome/css/font-awesome.min.css';
import './Underline.css'

const Footer = () => {
  return <>
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
      <path fill="#A8934C" fill-opacity="1" d="M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,250.7C960,267,1056,245,1152,250.7C1248,256,1344,288,1392,304L1440,320L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
    </svg>
      <footer id="contact">
      <div className="py-2" style={{ backgroundColor: '#A8934C' }}>
        <div class="container">
          <div class="row">
            <div class="col-md-6 col-xl-3 col-sm-10 mt-4">
              <h5 class="pb-0"><i class="fa-solid fa-user-group pe-1"></i>  About us</h5>
              <span class="text-dark">We provide high-quality cow, buffalo, and mixed milk collections with seamless tracking and convenient management for our valued customers.</span>
            </div>
            <div class="col-md-6 col-xl-3 col-sm-12">
              <h5 class="mt-4"><FaLink />  Important links</h5>
              <ul>
                <li><a href="#about" class="text-decoration-none link-secondary">About us</a></li>
                <li><a href="#" class="text-decoration-none link-secondary">Privacy policy</a></li>
                <li><a href="#" class="text-decoration-none link-secondary">Terms of services</a></li>
              </ul>
            </div>
            <div className="col-md-6 col-xl-3 col-sm-12 mt-3">
              <h5 class="mt-2"><FaMapMarkerAlt /> Our location</h5>
              <span class="text-dark" style={{ marginLeft: '15px' }}>111, Depalpur Indore<br />
              </span>
              <span style={{ marginLeft: '15px' }}>Madhya Pradesh<br /></span>
            </div>
            <div className="col-md-6 col-xl-3 col-sm-12">
              <h5 className="mt-4">
                <i className="fa-solid fa-paper-plane pe-1"></i> Stay Connected
              </h5>

              <div className="mt-3">
                <div className="mb-3">
                  <span className="form-label">
                    <FaUser className="me-2" /> Name: <strong>John Stubs</strong>
                  </span>
                </div>

                <div className="mb-3">
                  <span className="form-label">
                    <FaEnvelope className="me-2" /> Gmail: <strong>john.owner@gmail.com</strong>
                  </span>
                </div>

                <div className="mb-3">
                  <span className="form-label">
                    <IoCall className="me-2" /> Contact: <strong>+91 1234567890</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </>
}

export default Footer

