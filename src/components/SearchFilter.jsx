// src/components/SearchFilter.jsx
import React, { useState } from "react";

const SearchFilter = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    location: "",
    priceRange: "",
    propertyType: "",
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onFilter) onFilter(filters); // Pass filters to parent (like Properties page)
  };

  return (
    <div className="container my-4">
      <div className="card shadow-sm p-3">
        <form
          onSubmit={handleSubmit}
          className="row g-3 align-items-center justify-content-center"
        >
          {/* Location */}
          <div className="col-md-3">
            <input
              type="text"
              name="location"
              className="form-control"
              placeholder="Enter Location"
              value={filters.location}
              onChange={handleChange}
            />
          </div>

          {/* Price Range */}
          <div className="col-md-3">
            <select
              name="priceRange"
              className="form-select"
              value={filters.priceRange}
              onChange={handleChange}
            >
              <option value="">Select Price Range</option>
              <option value="0-50000">0 - 50,000 PKR</option>
              <option value="50000-100000">50,000 - 100,000 PKR</option>
              <option value="100000-500000">100,000 - 500,000 PKR</option>
              <option value="500000+">500,000+ PKR</option>
            </select>
          </div>

          {/* Property Type */}
          <div className="col-md-3">
            <select
              name="propertyType"
              className="form-select"
              value={filters.propertyType}
              onChange={handleChange}
            >
              <option value="">Select Property Type</option>
              <option value="house">House</option>
              <option value="flat">Flat</option>
              <option value="plot">Plot</option>
              <option value="shop">Shop</option>
            </select>
          </div>

          {/* Search Button */}
          <div className="col-md-2 text-center">
            <button type="submit" className="btn btn-primary w-100">
              Search
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchFilter;