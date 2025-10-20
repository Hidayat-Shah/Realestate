// src/pages/Properties.jsx
import React, { useState, useEffect } from "react";
import PropertyCard from "../Components/PropertyCard";
import SearchFilter from "../Components/SearchFilter";

const Properties = () => {
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [allProperties, setAllProperties] = useState([]);

  // ✅ Default sample data
  const sampleProperties = [
    {
      _id: "1",
      title: "Luxury Villa in Swat",
      location: "Swat, KPK",
      price: "2500000",
      description: "Spacious villa surrounded by mountains.",
      image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7",
    },
    {
      _id: "2",
      title: "Flat in Islamabad",
      location: "Islamabad, G-10",
      price: "1200000",
      description: "Modern flat with balcony view.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    },
    {
      _id: "3",
      title: "Shop in Mingora Bazaar",
      location: "Mingora, Swat",
      price: "600000",
      description: "Ideal for small business setup.",
      image: "https://blog.sothebysrealty.ae/hs-fs/hubfs/Largest%20Shopping%20Malls-jpg.jpeg?width=1600&height=1067&name=Largest%20Shopping%20Malls-jpg.jpeg",
      
    },
    {
      _id: "4",
      title: "Residential Plot in Malakand",
      location: "Malakand",
      price: "900000",
      description: "Prime location near city area.",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
    },
  ];

  // ✅ Load from localStorage + default data
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("properties")) || [];
    // Merge localStorage properties with sample data
    const combined = [...sampleProperties, ...saved];
    setAllProperties(combined);
  }, []);

  // ✅ Filter logic
  const handleFilter = (filters) => {
    const filtered = allProperties.filter((p) => {
      const price = parseInt(p.price.toString().replace(/,/g, ""));
      return (
        (!filters.location ||
          p.location.toLowerCase().includes(filters.location.toLowerCase())) &&
        (!filters.propertyType ||
          p.propertyType?.toLowerCase().includes(filters.propertyType.toLowerCase()) ||
          p.title.toLowerCase().includes(filters.propertyType.toLowerCase())) &&
        (!filters.priceRange || checkPriceRange(price, filters.priceRange))
      );
    });
    setFilteredProperties(filtered);
  };

  // ✅ Helper: Check price range
  const checkPriceRange = (price, range) => {
    switch (range) {
      case "0-500000":
        return price <= 500000;
      case "500000-1000000":
        return price > 500000 && price <= 1000000;
      case "1000000+":
        return price > 1000000;
      default:
        return true;
    }
  };

  const displayProperties =
    filteredProperties.length > 0 ? filteredProperties : allProperties;

  return (
    <div className="container my-4">
      <h2 className="text-center fw-bold mb-4">🏘️ All Properties</h2>

      {/* Search & Filter Component */}
      <SearchFilter onFilter={handleFilter} />

      {/* Property Cards */}
      <div className="row mt-4">
        {displayProperties.length > 0 ? (
          displayProperties.map((property, index) => (
            <PropertyCard key={index} property={property} />
          ))
        ) : (
          <p className="text-center text-muted mt-4">No properties found.</p>
        )}
      </div>
    </div>
  );
};

export default Properties;
