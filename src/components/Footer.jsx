import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css'; // Assuming you have a CSS file for styling

function Footer() {
  return (
    <footer className="bg-dark text-white ">
  <div className="container p-5">
    <div className="row text-start">
      {/* QUICK CONTACT */}
      <div className="col-6 col-md-3 mb-4">
        <h5 className="fw-bold">QUICK CONTACT</h5>
        <p><i className="fas fa-phone-alt me-2"></i> +91 91500 65105</p>
        <p><i className="fas fa-envelope me-2"></i> info@yourdomain.com</p>
        {/* <p><i className="fas fa-envelope me-2"></i> sales@yourdomain.com</p> */}
        {/* <p><i className="fas fa-headset me-2"></i> Request Call Back</p> */}
        <p><i className="fas fa-phone me-2"></i> Contact Us</p>
      </div>

      {/* QUICK LINKS */}
      <div className="col-6 col-md-3 mb-4 text-start">
        <h5 className="fw-bold">QUICK LINKS</h5>
        <p > <NavLink to="/blogs">Blogs</NavLink></p>
        <p><NavLink to="/services">Services</NavLink></p>
        <p><NavLink to="/about">About Us</NavLink></p>
        
      </div>

      {/* OUR SERVICES */}
      <div className="col-6 col-md-3 mb-4">
        <h5 className="fw-bold">OUR SERVICES</h5>
        {/* <p>Magento Development</p> */}
        <p> navLinks Digital Marketing</p>
        <p>Google Ads</p>
        <p>SEO Services</p>
        {/* <p>WordPress Development</p> */}
        {/* <p>Page Speed Optimization</p> */}
        {/* <p>Logo Designing</p>
        <p>SSL Installation</p> */}
      </div>

      {/* ABOUT / LOGO / DESCRIPTION */}
      <div className="col-6 col-md-3 mb-4 text-center">
        <img src="/images/logo.png" alt="Logo" className="mb-2 w-50" style={{ maxWidth: "150px" }} />
        <p className="small">
          We’re your Digitel Marketing experts. 
          {/* We help businesses grow by leveraging the power of digital marketing. */}
        </p>
      </div>
    </div>
  </div>

  {/* BOTTOM COPYRIGHT & SOCIAL */}
  <div className="bg-dark text-white py-3 mt-3 border-top">
    <div className="container d-md-flex justify-content-between align-items-center">
      <small>&copy; 2025 Your Company Name. All rights reserved.</small>
      <div className="social-icons mt-2 mt-md-0">
        <a href="#" className="text-white me-3 rounded-circle bg-primary d-inline-flex align-items-center justify-content-center" style={{ width: '25px', height: '25px' }}><i className="fab fa-facebook-f"></i></a>
        <a href="#" className="text-white me-3 rounded-circle bg-primary d-inline-flex align-items-center justify-content-center" style={{ width: '25px', height: '25px' }}><i className="fab fa-linkedin-in"></i></a>
        <a href="#" className="text-white me-3 rounded-circle bg-danger d-inline-flex align-items-center justify-content-center" style={{ width: '25px', height: '25px' }}><i className="fab fa-youtube"></i></a>
        <a href="#" className="text-white rounded-circle  d-inline-flex align-items-center justify-content-center instagram-icon" style={{ width: '25px', height: '25px' ,}}><i className="fab fa-instagram"></i></a>
      </div>
    </div>
  </div>
</footer>

  );
}
export default Footer;