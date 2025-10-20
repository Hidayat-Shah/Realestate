// src/pages/About.jsx
import React from "react";

const About = () => {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        {/* Image Section */}
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
            alt="Real Estate"
            className="img-fluid rounded shadow-sm"
          />
        </div>

        {/* Text Section */}
        <div className="col-md-6">
          <h2 className="fw-bold mb-3">About Our Real Estate Platform</h2>
          <p className="text-muted">
            Our platform connects property seekers with property owners and trusted
            agents across the region. We aim to make property searching, buying, and
            renting simpler and more transparent.
          </p>

          <p className="text-muted">
            Whether you’re looking for a family home, an investment property, or a
            rental, we provide a wide range of verified listings to help you make the
            best choice with confidence.
          </p>

          <ul className="list-unstyled">
            <li>🏘 Verified property listings</li>
            <li>👨‍💼 Trusted agents and owners</li>
            <li>📍 Easy search and filter system</li>
            <li>💬 Direct contact with property owners</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
