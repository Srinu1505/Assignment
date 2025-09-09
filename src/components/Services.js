import React from "react";
import "./../styles/Services.css";

function Services() {
  return (
    <section id="services" className="services-section">
      <h2>Our Services</h2>
      <div className="services-container">
        <div className="service-card">
          <h3>Web Design</h3>
          <p>Modern and responsive web design tailored for your business.</p>
        </div>
        <div className="service-card">
          <h3>Development</h3>
          <p>High-performance websites and applications built for scale.</p>
        </div>
        <div className="service-card">
          <h3>Branding</h3>
          <p>Creative branding solutions that make your business stand out.</p>
        </div>
      </div>
    </section>
  );
}
export default Services;