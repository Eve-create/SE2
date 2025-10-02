import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { LuCircleChevronUp, LuShoppingBag } from "react-icons/lu";
import CulturalContent from "../Components/CulturalContent";
import Navbar from "../Components/Navbar";
import Donation from "../Components/Donation";
import "../Styles/Home.css"; 
import { useAddToCart } from "../Components/AddToCart";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const [popupMessage, setPopupMessage] = useState(""); 
  const navigate = useNavigate();
  const { addToCart } = useAddToCart();

  const culturalRef = useRef(null);
  const donationRef = useRef(null);
  const productListRef = useRef(null);

  useEffect(() => {
    axios.get("http://localhost:8000/api/productlist")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error loading products:", err));

    const message = localStorage.getItem("welcomeMessage");
    if (message) {
      setWelcomeMessage(message);
      localStorage.removeItem("welcomeMessage");
      setTimeout(() => setWelcomeMessage(""), 3000);
    }
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
    setPopupMessage(`✅ ${product.name} added to cart`);
    setTimeout(() => setPopupMessage(""), 2000); 
  };

  const handleCardClick = (id) => navigate(`/products/${id}`);
  const handleViewAll = () => navigate("/products");

  const displayedProducts = products.slice(0, 5);

  return (
    <div>
      {welcomeMessage && (
        <div style={{ marginTop: "30px", textAlign: "center", fontWeight: "bold" }}>
          {welcomeMessage}
        </div>
      )}

      {popupMessage && (
        <div className="popup-message">
          {popupMessage}
        </div>
      )}

      <Navbar
        onAboutClick={() => culturalRef.current?.scrollIntoView({ behavior: "smooth" })}
        onFundraisingClick={() => donationRef.current?.scrollIntoView({ behavior: "smooth" })}
        onShopClick={() => productListRef.current?.scrollIntoView({ behavior: "smooth" })}
      />

      <div ref={culturalRef}>
        <CulturalContent />
      </div>

      <div ref={productListRef} className="products">
        <p className="products-title">Featured Products</p>
        <div className="product-list featured-products">
          {displayedProducts.length > 0 ? (
            displayedProducts.map((p) => (
              <div key={p.id} className="product-card bg-white shadow rounded-lg p-4">
                <div onClick={() => handleCardClick(p.id)} className="cursor-pointer">
                  {p.image && (
                    <img
                      src={`http://127.0.0.1:8000/storage/${p.image}`}
                      alt={p.name}
                      className="h-40 w-full object-cover rounded"
                    />
                  )}
                  <h3 className="text-lg font-semibold mt-2">{p.name}</h3>
                  <span className="text-indigo-600 font-bold">
                    {p.price ? `₱${p.price}` : ""}
                  </span>
                </div>

                <LuShoppingBag
                  size={30}
                  className="add-to-cart-button"
                  onClick={() => handleAddToCart(p)}
                />
              </div>
            ))
          ) : (
            <p className="no-products">No products found.</p>
          )}
        </div>

        <div className="view-all-products mt-4 text-center">
          <button
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            onClick={handleViewAll}
          >
            View All
          </button>
        </div>
      </div>

      <div ref={donationRef}>
        <Donation />
      </div>

      <div className="button-upward">
        <LuCircleChevronUp
          size={24}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        />
        <p>© 2025 All Rights Reserved.</p>
      </div>
    </div>
  );
};

export default Home;
