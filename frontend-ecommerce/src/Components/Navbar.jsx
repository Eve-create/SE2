import React, { useState } from "react";
import { LuUserRound, LuShoppingCart } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../Styles/Navbar.css";
import SearchProduct from "./SearchProduct";
import { useAddToCart } from "./AddToCart"; // ✅ import cart hook

const Navbar = ({ onSearchResults, onAboutClick, onFundraisingClick }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { cart } = useAddToCart(); // ✅ get cart

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const goHome = () => navigate("/home");

  // Perform search
  const performSearch = async () => {
    if (searchQuery.trim() === "") {
      alert("Please enter something to search.");
      return;
    }
    try {
      const res = await axios.get(
        `http://localhost:8000/api/productlist?search=${encodeURIComponent(searchQuery)}`
      );
      if (onSearchResults) onSearchResults(res.data);
    } catch (err) {
      console.error("Search error:", err);
      alert("Something went wrong while searching.");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") performSearch();
  };

  return (
    <div className="nav-bar">
      <p className="go-home" onClick={goHome}>LLERAMART</p>
      <ul className="nav-menu">
        <li onClick={() => navigate("/about")}>About</li>
        <li onClick={() => navigate("/products")}>Shop</li>
        <li onClick={onFundraisingClick}>Fundraising</li>
      </ul>
      <div className="searchProfileCart">
        <ul>
          <li>
            <SearchProduct />
          </li>
          <li className="user-menu">
            <LuUserRound
              size={30}
              className="user-icon"
              onClick={() => setShowDropdown(!showDropdown)}
            />
            {showDropdown && (
              <ul className="dropdown-menu">
                <li onClick={handleLogout}>Logout</li>
              </ul>
            )}
          </li>
          <li className="cart-wrapper">
            <LuShoppingCart
              className="cart-icon"
              size={30}
              onClick={() => navigate("/cart")}
            />
            {cart.length > 0 && (
              <span className="cart-count">{cart.length}</span>
            )}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
