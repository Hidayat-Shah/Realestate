// src/pages/AddProperty.jsx
import React, { useState } from "react";

const AddProperty = () => {
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    description: "",
    image: "",
    propertyType: "",
  });

  // ✅ Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Get existing properties from localStorage
    const existing = JSON.parse(localStorage.getItem("properties")) || [];

    // Add new property
    const updated = [...existing, formData];

    // Save to localStorage
    localStorage.setItem("properties", JSON.stringify(updated));

    alert("✅ Property added successfully!");

    // Reset form
    setFormData({
      title: "",
      location: "",
      price: "",
      description: "",
      image: "",
      propertyType: "",
    });
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm p-4">
            <h3 className=" text-center fw-bold mb-4">Add New Property</h3>

            <form onSubmit={handleSubmit}>
              {/* Title */}
              <div className="mb-3">
                <label className="form-label">Property Title</label>
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  placeholder="Enter property title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Location */}
              <div className="mb-3">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  name="location"
                  className="form-control"
                  placeholder="Enter location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Property Type */}
              <div className="mb-3">
                <label className="form-label">Property Type</label>
                <select
                  name="propertyType"
                  className="form-select"
                  value={formData.propertyType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select type</option>
                  <option value="House">House</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Plot">Plot</option>
                  <option value="Shop">Shop</option>
                </select>
              </div>

              {/* Price */}
              <div className="mb-3">
                <label className="form-label">Price (PKR)</label>
                <input
                  type="number"
                  name="price"
                  className="form-control"
                  placeholder="Enter price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  className="form-control"
                  rows="3"
                  placeholder="Write short description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {/* Image URL */}
              <div className="mb-3">
                <label className="form-label">Image URL</label>
                <input
                  type="text"
                  name="image"
                  className="form-control"
                  placeholder="Paste property image URL"
                  value={formData.image}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn btn-success w-100">
                Add Property
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProperty;
