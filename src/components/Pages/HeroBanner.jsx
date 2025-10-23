import React from 'react';
import "../Navbar.css"; // Assuming you have a CSS file for styling

export default function HeroBanner() {
  return (
    <section className="bg-dark text-white py-5" style={{ backgroundImage: "url('/images/bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="container d-flex flex-wrap align-items-center justify-content-between">
        <div className="col-md-6">
          <h1 className="display-5 fw-bold " style={{ color: "#00BFFF" }}>
            Empowering Growth, Driving Innovation
          </h1>
          <p className="lead fs-6" style={{ color: "#fff" }}>
            We build smart digital solutions to help your business thrive in a connected world.
          </p>
          <a href="/services" className="btn btn-lg" style={{ backgroundColor: "#7F00FF", color: "#fff" }}>
            Our Services
          </a>
        </div>
        <div className="col-md-5 text-center mt-4 mt-md-0">
           <div id="heroCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="3000">
    <div className="carousel-inner">
      <div className="carousel-item active d-flex justify-content-center align-items-center h-100">
        <img src="/images/dev.svg" className="d-block w-100" alt="Slide 1" style={{ maxHeight: "400px", maxWidth: "400px" }} />
      </div>
      <div className="carousel-item d-flex justify-content-center align-items-center h-100">
        <img src="/images/dev2.svg" className="d-block w-100" alt="Slide 2" style={{ maxHeight: "400px",maxWidth: "400px"}} />
      </div>
      <div className="carousel-item d-flex justify-content-center align-items-center h-100">
        <img src="/images/dev3.svg" className="d-block w-100" alt="Slide 3" style={{ maxHeight: "400px", maxWidth: "400px"}} />
      </div>
    </div>
  </div>
          </div>
        </div>
      </section>
  );
}