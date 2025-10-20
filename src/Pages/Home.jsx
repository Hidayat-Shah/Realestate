// src/pages/Home.jsx
import React, { useState } from "react";
import HeroSection from "../Components/HeroSection";
import SearchFilter from "../Components/SearchFilter";
import PropertyCard from "../Components/PropertyCard";

const Home = () => {
  const [filteredProperties, setFilteredProperties] = useState([]);

  // Sample property data (you can later fetch from backend)
  const properties = [
    {
      _id: "1",
      title: "Luxury House in Swat",
      location: "Swat, KPK",
      price: "2,500,000",
      description: "A beautiful luxury home surrounded by mountains.",
      image:
        "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7",
    },
    {
      _id: "2",
      title: "Modern Apartment in Islamabad",
      location: "Islamabad, F-8",
      price: "1,800,000",
      description: "Spacious apartment in the city center.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    },
    {
      _id: "3",
      title: "Commercial Shop in Mingora",
      location: "Mingora Bazaar",
      price: "900,000",
      description: "Perfect for small business or shop setup.",
      image:
        "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7",
    },
  ];

  // Handle filters from SearchFilter.jsx
  const handleFilter = (filters) => {
    const filtered = properties.filter((p) => {
      return (
        (!filters.location ||
          p.location.toLowerCase().includes(filters.location.toLowerCase())) &&
        (!filters.propertyType ||
          p.title.toLowerCase().includes(filters.propertyType.toLowerCase())) &&
        (!filters.priceRange || checkPriceRange(p.price, filters.priceRange))
      );
    });
    setFilteredProperties(filtered);
  };

  // Helper function to check price range
  const checkPriceRange = (price, range) => {
    const p = parseInt(price.replace(/,/g, ""));
    if (range === "0-50000") return p <= 50000;
    if (range === "50000-100000") return p > 50000 && p <= 100000;
    if (range === "100000-500000") return p > 100000 && p <= 500000;
    if (range === "500000+") return p > 500000;
    return true;
  };

  const displayProperties =
    filteredProperties.length > 0 ? filteredProperties : properties;

  return (
    <>
      <HeroSection />
      <SearchFilter onFilter={handleFilter} />

      <div className="container my-4">
        <h3 className="text-center mb-4 fw-bold">🏡 Featured Properties</h3>
        <div className="row">
          {displayProperties.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
