// src/components/HeroSection.jsx
import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      className="bg-light text-dark text-center py-5"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1568605114967-8130f3a36994')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
      }}
    >
      <div className="bg-dark bg-opacity-50 py-5">
        <div className="container">
          <h1 className="fw-bold display-4 mb-3">
            Find Your Dream Property
          </h1>
          <p className="lead mb-4">
            Discover the best houses, apartments, and plots for sale or rent.
          </p>
          <Link to="/properties" className="btn btn-primary btn-lg mx-2">
            Browse Properties
          </Link>
          <Link to="/add-property" className="btn btn-outline-light btn-lg mx-2">
            List Your Property
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
