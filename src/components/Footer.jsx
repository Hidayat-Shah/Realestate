// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container text-center">
        <h5 className="fw-bold mb-3">🏠 RealEstate</h5>
        <p className="mb-1">
          Find your dream property easily with trusted agents and verified listings.
        </p>

        <div className="d-flex justify-content-center mb-2">
          <a href="#" className="text-light mx-2 text-decoration-none">
            Facebook
          </a>
          <a href="#" className="text-light mx-2 text-decoration-none">
            Twitter
          </a>
          <a href="#" className="text-light mx-2 text-decoration-none">
            Instagram
          </a>
        </div>

        <p className="mb-0 small">
          © {new Date().getFullYear()} RealEstate. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
