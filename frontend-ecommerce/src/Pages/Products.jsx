import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import Navbar from "../Components/Navbar";
import "../Styles/Products.css";
import { useAddToCart } from "../Components/AddToCart";
import { LuShoppingBag } from "react-icons/lu";

function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [popupMessage, setPopupMessage] = useState(""); // ✅ popup
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useAddToCart();

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/productlist")
      .then((res) => {
        setProducts(res.data);
        setFilteredProducts(res.data);
      })
      .catch((err) => console.error("Error loading products:", err));
  }, []);

  useEffect(() => {
    if (location.state?.searchResults) {
      setFilteredProducts(location.state.searchResults);
    }
  }, [location.state]);

  const handleAddToCart = (product) => {
    addToCart(product);
    setPopupMessage(`✅ ${product.name} added to cart`);
    setTimeout(() => setPopupMessage(""), 2000);
  };

  const handleCardClick = (id) => navigate(`/products/${id}`);

  const groupedProducts = filteredProducts.reduce((groups, product) => {
    const category = product.category || "Uncategorized";
    if (!groups[category]) groups[category] = [];
    groups[category].push(product);
    return groups;
  }, {});

  return (
    <div>
      {/* ✅ Center Popup */}
      {popupMessage && (
        <div className="popup-message">
          {popupMessage}
        </div>
      )}

      <Navbar
        onAboutClick={() => navigate("/home", { state: { section: "about" } })}
        onFundraisingClick={() => navigate("/donation")}
      />

      <div className="products-container">
        {filteredProducts.length === 0 ? (
          <p className="no-products">No products found.</p>
        ) : (
          Object.keys(groupedProducts).map((category) => (
            <div key={category} className="category-section">
              <h2 className="category-title">{category}</h2>
              <div className="category-products">
                {groupedProducts[category].map((product) => (
                  <div key={product.id} className="product-card bg-white shadow rounded-lg p-4">
                    <div onClick={() => handleCardClick(product.id)} className="cursor-pointer">
                      {product.image && (
                        <img
                          src={`http://127.0.0.1:8000/storage/${product.image}`}
                          alt={product.name}
                          className="product-image"
                        />
                      )}
                      <h3 className="product-name">{product.name}</h3>
                      {product.price && (
                        <span className="product-price">₱{product.price}</span>
                      )}
                    </div>

                    <LuShoppingBag
                      size={30}
                      className="add-to-cart-button"
                      onClick={() => handleAddToCart(product)}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Products;
