import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { LuArrowLeft } from "react-icons/lu";
import "../Styles/ProductDetails.css"; // create this file for styling

function ProductDetails() {
  const { id } = useParams(); // get product id from URL
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/productlist/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("Error loading product details:", err));
  }, [id]);

  if (!product) {
    return <p>Loading product details...</p>;
  }

  return (
    <div>
      <LuArrowLeft size={30} onClick={() => window.history.back()} /> 
      <div className="product-details-container">
        <div className="product-details-card">
          {product.image && (
            <img
              src={`http://127.0.0.1:8000/storage/${product.image}`}
              alt={product.name}
              className="product-details-image"
            />
          )}
          <h2 className="product-details-title">{product.name}</h2>
          <p className="product-details-description">{product.description}</p>
          <p className="product-details-price">₱{product.price}</p>
          <p className="product-details-stock">
            Stock: {product.stock ? product.stock : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
