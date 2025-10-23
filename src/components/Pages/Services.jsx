import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "animate.css";
import "../Navbar.css";

const Services = () => {
  const services = [
    {
      title: "Web Development",
      desc: "Building responsive and dynamic websites."
    },
    {
      title: "Mobile App Development",
      desc: "Creating sleek Android & iOS applications."
    },
    {
      title: "Digital Marketing",
      desc: "SEO, social media marketing, and brand promotion."
    },
    {
      title: "Shopify Development services",
      desc: "Custom Shopify stores for e-commerce success."
    },
    {
      title: "Event Marketing services",
      desc: "Promoting events through digital channels."
    },
    {
      title: "Influencers Marketing services",
      desc: "Connecting brands with influencers for better reach."
    },
    {
      title: "Video Production services",
      desc: "High-quality video content creation."
    },
    {
      title: "Content Writing services",
      desc: "Engaging and SEO-friendly content writing."
    },
    {
      title: "Instagram Marketing",
      desc: "Boosting brand presence on Instagram."
    }
  ];

  return (
    <div className="container py-5">
      <h2 className="text-primary mb-4 animate__animated animate__fadeInDown">
        Our Services
      </h2>
      <div className="row">
        {services.map((s, i) => (
          <div
            className="col-md-6 col-lg-4"
            key={i}
          >
            <div
              className="service-card animate__animated animate__zoomIn"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="card-body">
                <h5 className="card-title">{s.title}</h5>
                <p className="card-text">{s.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;