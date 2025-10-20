// src/components/PropertyCard.jsx
import React from "react";
import { Link } from "react-router-dom";

const PropertyCard = ({ property }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow-sm h-100">
        <img
          src={property.image || "https://via.placeholder.com/400x250"}
          className="card-img-top"
          alt={property.title}
          style={{ height: "220px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h5 className="card-title fw-bold">{property.title}</h5>
          <p className="text-muted mb-1">{property.location}</p>
          <p className="text-success fw-semibold">PKR {property.price}</p>
          <p className="card-text" style={{ fontSize: "0.9rem" }}>
            {property.description?.substring(0, 60)}...
          </p>
          <Link
            to={`/property/${property._id}`}
            className="btn btn-sm btn-outline-primary w-100"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;