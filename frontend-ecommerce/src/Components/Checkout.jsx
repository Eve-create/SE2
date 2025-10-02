import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAddToCart } from "./AddToCart";
import "../Styles/Checkout.css";

function Checkout() {
    const navigate = useNavigate();
    const location = useLocation();
    const { selectedItems } = location.state || [];
    const { removeFromCart } = useAddToCart();
    const [formData, setFormData] = useState({
        name: "",
        contact: "",
        address: "",
    });
    const [showPayment, setShowPayment] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("");
    const [cardNumber, setCardNumber] = useState("");
    const [gcashNumber, setGcashNumber] = useState("");
    const [error, setError] = useState("");

    const totalAmount = 500; 

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePaymentSubmit = () => {
        // Validation
        if (paymentMethod === "Credit Card" && cardNumber.length !== 16) {
            return setError("Invalid card number. Must be 16 digits.");
        }
        if (paymentMethod === "Gcash" && gcashNumber.length !== 11) {
            return setError("Invalid GCash number. Must be 11 digits.");
        }

        // Remove checked items from cart
        selectedItems.forEach(item => removeFromCart(item.id));

        // Payment successful
        alert("✅ Payment Successful!");
        navigate("/home");
    };

    return (
        <div className="checkout-page">
            <h2>Checkout</h2>
            <form
                className="checkout-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    setShowPayment(true);
                    setError("");
                }}
            >
                <div className="form-group">
                    <label>Name:</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required />
                </div>

                <div className="form-group">
                    <label>Contact Number:</label>
                    <input
                        type="text"
                        name="contact"
                        value={formData.contact}
                        onChange={handleInputChange}
                        required />
                </div>

                <div className="form-group">
                    <label>Address:</label>
                    <input 
                    type="text" 
                    name="address" 
                    value={formData.address} 
                    onChange={handleInputChange} 
                    required />
                </div>

                <button type="submit">Submit</button>
            </form>

            {showPayment && (
                <div className="payment-modal">
                    <div className="payment-content">
                        <h3>Select Payment Method</h3>

                        <select
                            value={paymentMethod}
                            onChange={(e) => {
                                setPaymentMethod(e.target.value);
                                setCardNumber("");
                                setGcashNumber("");
                                setError("");
                            }}
                        >
                            <option value="">--Choose--</option>
                            <option value="Credit Card">Credit Card</option>
                            <option value="Gcash">Gcash</option>
                            <option value="Cash on Delivery">Cash on Delivery</option>
                        </select>

                        {paymentMethod === "Credit Card" && (
                            <div className="payment-input">
                                <input
                                    type="text"
                                    placeholder="Enter 16-digit card number"
                                    maxLength={16}
                                    value={cardNumber}
                                    onChange={(e) => setCardNumber(e.target.value)}
                                />
                                {error && <p style={{ color: "red" }}>{error}</p>}
                                <p>You are paying ₱{totalAmount.toFixed(2)}</p>
                                <button onClick={handlePaymentSubmit}>PAY NOW</button>
                            </div>
                        )}

                        {paymentMethod === "Gcash" && (
                            <div className="payment-input">
                                <input
                                    type="text"
                                    placeholder="Enter 11-digit GCash number"
                                    maxLength={11}
                                    value={gcashNumber}
                                    onChange={(e) => setGcashNumber(e.target.value)}
                                />
                                {error && <p style={{ color: "red" }}>{error}</p>}
                                <p>You are paying ₱{totalAmount.toFixed(2)}</p>
                                <button onClick={handlePaymentSubmit}>PAY NOW</button>
                            </div>
                        )}

                        {paymentMethod === "Cash on Delivery" && (
                            <div className="payment-input">
                                <p>Please prepare ₱{totalAmount.toFixed(2)} for your order.</p>
                                <button
                                    onClick={() => {
                                        // Remove checked items from cart
                                        selectedItems.forEach(item => removeFromCart(item.id));

                                        alert("✅ Order Placed Successfully!");
                                        navigate("/home");
                                    }}
                                >
                                    CONFIRM ORDER
                                </button>
                            </div>
                        )}


                        <button
                            className="close-modal"
                            onClick={() => setShowPayment(false)}
                        >
                            X
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Checkout;
