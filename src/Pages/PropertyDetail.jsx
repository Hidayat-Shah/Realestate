import React from "react";
import { useParams, Link } from "react-router-dom";

const PropertyDetails = () => {
  const { id } = useParams();

  // ✅ Sample data (same as in Properties.jsx)
  const sampleProperties = [
    {
      _id: "1",
      title: "Luxury Villa in Swat",
      location: "Swat, KPK",
      price: "2,500,000",
      description: "Spacious villa surrounded by mountains.",
      image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7",
    },
    {
      _id: "2",
      title: "Flat in Islamabad",
      location: "Islamabad, G-10",
      price: "1,200,000",
      description: "Modern flat with balcony view.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    },
    {
      _id: "3",
      title: "Shop in Mingora Bazaar",
      location: "Mingora, Swat",
      price: "600,000",
      description: "Ideal for small business setup.",
      image: "https://images.unsplash.com/photo-1600585154207-76e64f0b5b3f",
    },
    {
      _id: "4",
      title: "Residential Plot in Malakand",
      location: "Malakand",
      price: "900,000",
      description: "Prime location near city area.",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
    },
  ];

  // ✅ Get properties from localStorage
  const localProperties = JSON.parse(localStorage.getItem("properties")) || [];

  // ✅ Combine both lists
  const allProperties = [...sampleProperties, ...localProperties];

  // ✅ Find property by id
  const property = allProperties.find((p) => p._id === id);

  if (!property) {
    return (
      <div className="container my-5 text-center">
        <h4 className="text-danger">Property not found 😕</h4>
        <Link to="/properties" className="btn btn-outline-primary mt-3">
          Back to Properties
        </Link>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-md-6">
          <img
            src={property.image || "https://via.placeholder.com/600x400"}
            alt={property.title}
            className="img-fluid rounded shadow-sm"
          />
        </div>
        <div className="col-md-6">
          <h2 className="fw-bold">{property.title}</h2>
          <p className="text-muted">{property.location}</p>
          <h4 className="text-success mb-3">PKR {property.price}</h4>
          <p>{property.description}</p>

          <Link to="/contact" className="btn btn-primary me-2">
            Contact Owner
          </Link>
          <Link to="/properties" className="btn btn-outline-secondary">
            Back to Properties
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
