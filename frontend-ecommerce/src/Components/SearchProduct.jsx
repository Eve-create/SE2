import React, { useState } from 'react';
import '../Styles/SearchProduct.css';
import axios from "axios";

const SearchProduct = ({ onSearchResults, onSearchScroll }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const performSearch = async () => {
    if (searchQuery.trim() !== "") {
      try {
        // Laravel backend: /api/productlist?search=query
        const res = await axios.get(
          `http://localhost:8000/api/productlist?search=${encodeURIComponent(searchQuery)}`
        );
        onSearchResults(res.data);

        // Scroll to products after search
        if (onSearchScroll) onSearchScroll();
      } catch (err) {
        console.error("Search error:", err.response || err);
        alert("Something went wrong while searching.");
      }
    } else {
      alert("Please enter something to search.");
    }
  };

  const handleInputChange = (e) => setSearchQuery(e.target.value);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") performSearch();
  };

  return (
    <div className="search-box">
      
      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        className="search-input"
      />
    </div>
  );
};

export default SearchProduct;
