import React, { useState } from "react";
import { Form, Button, Container, Alert } from "react-bootstrap";
import axios from "axios";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/contact", form);
      setStatus("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("Failed to send message.");
    }
  };

  return (
    
    <div className="container py-5" style={{ fontFamily: 'Poppins, sans-serif' }}>
  <div className="row align-items-center">
    {/* Left side - Contact Form */}
    <div className="col-md-6">
      <h2 className="text-primary mb-4">Contact Us</h2>
      <p className="text-muted">We'd love to hear from you. Please fill out the form below.</p>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea
            name="message"
            className="form-control"
            rows="4"
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <button className="btn btn-primary w-100">Send Message</button>
      </form>
      {status && <div className="mt-3 alert alert-info">{status}</div>}
    </div>

    {/* Right side - Image */}
    <div className="col-md-6 text-center">
      <img
        src="/images/contact1.jpg"
        alt="Contact Illustration"
        className="img-fluid"
        style={{ maxHeight: "500px" }}
      />
    </div>
  </div>

  {/* Google Map */}
  <div className="container mt-5">
    <div className="mt-5">
      <h4 className="text-primary text-center">Our Location</h4>
      <iframe
        src="https://www.google.com/maps/embed?pb=..." // Replace with actual map link
        width="100%"
        height="250"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        title="Google Map"
      ></iframe>
    </div>
  </div>

  {/* Contact Cards */}
  <div className="container mt-5">
    <div className="row text-center">
      <div className="col-md-4 mb-4">
        <div className="card h-100 shadow-lg border-2">
          <div className="card-body">
            <img src="/images/phone.jpg" className="mb-3" alt="Phone" style={{ width: '60px' }} />
            <p className="mb-0">+91 93479 38493</p>
          </div>
        </div>
      </div>
      <div className="col-md-4 mb-4">
        <div className="card h-100 shadow-lg border-2">
          <div className="card-body">
            <img src="/images/email.jpg" className="mb-3" alt="Email" style={{ width: '60px' }} />
            <p className="mb-0">support@yourdomain.com</p>
          </div>
        </div>
      </div>
      <div className="col-md-4 mb-4">
        <div className="card h-100 shadow-lg border-2">
          <div className="card-body">
            <img src="/images/location.jpg" className="mb-3" alt="Location" style={{ width: '60px' }} />
            <p className="mb-0">123 Business Street, Chennai, Tamil Nadu</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div className="container-fluid mt-5">
    <div className="row">
      <div className="col-md-4">
        <img src="images/faq.jpg" alt="" width="300px" />
      </div>
      <div className="col-md-8">
        <h2>Have Any Queries For Our Company?</h2>
      </div>
    </div>
  </div>
</div>

  );
}
