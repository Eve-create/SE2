import React, { useState } from "react";
import { useAddToCart } from "./AddToCart";
import { LuCircleArrowLeft, LuSquareX } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import "../Styles/Cart.css";

function Cart() {
    const { cart, removeFromCart, updateQuantity } = useAddToCart();
    const navigate = useNavigate();

    const [checkedItems, setCheckedItems] = useState(
        cart.reduce((acc, item) => {
            acc[item.id] = true;
            return acc;
        }, {})
    );

    // ✅ Check if all items are selected
    const allChecked = cart.length > 0 && cart.every((item) => checkedItems[item.id]);

    // ✅ Toggle individual item
    const toggleCheckbox = (id) => {
        setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    // ✅ Toggle all items
    const toggleAll = () => {
        if (allChecked) {
            // uncheck all
            setCheckedItems(cart.reduce((acc, item) => ({ ...acc, [item.id]: false }), {}));
        } else {
            // check all
            setCheckedItems(cart.reduce((acc, item) => ({ ...acc, [item.id]: true }), {}));
        }
    };

    const totalPrice = cart.reduce(
        (sum, item) =>
            checkedItems[item.id] ? sum + item.price * item.qty : sum,
        0
    );

    return (
        <div className="cart-page">
            <LuCircleArrowLeft
                className="back-icon"
                size={27}
                onClick={() => navigate("/home")}
            />

            <h2>Your Cart</h2>

            {cart.length === 0 ? (
                <p className="no-items">No items in cart.</p>
            ) : (
                <>
                    {/* ✅ Select All */}
                    <div className="select-all">
                        <input
                            type="checkbox"
                            checked={allChecked}
                            onChange={toggleAll}
                        />
                        <label>Select All</label>
                    </div>

                    <div className="cart-items">
                        {cart.map((item) => (
                            <div key={item.id} className="cart-item">
                                <input
                                    type="checkbox"
                                    checked={checkedItems[item.id] || false}
                                    onChange={() => toggleCheckbox(item.id)}
                                />
                                <img
                                    src={`http://127.0.0.1:8000/storage/${item.image}`}
                                    alt={item.name}
                                    className="cart-item-img"
                                />
                                <div>
                                    <h3>{item.name}</h3>
                                    <p>₱{item.price}</p>
                                </div>

                                <ul className="cart-item-actions">
                                    <li>
                                        <div className="quantity-control">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.qty - 1)}
                                                disabled={item.qty <= 1}
                                            >
                                                -
                                            </button>
                                            <span>{item.qty}</span>
                                            <button onClick={() => updateQuantity(item.id, item.qty + 1)}>
                                                +
                                            </button>
                                        </div>
                                    </li>
                                    <li>
                                        <LuSquareX
                                            className="remove-btn"
                                            size={26}
                                            onClick={() => removeFromCart(item.id)}
                                        />
                                    </li>
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Total: ₱{totalPrice.toFixed(2)}</h3>
                        <button
                            className="checkout-btn"
                            disabled={totalPrice === 0}
                            onClick={() => {
                                const selectedItems = cart.filter(item => checkedItems[item.id]);
                                navigate("/checkout", { state: { selectedItems } });
                            }}
                        >
                            Proceed to Checkout
                        </button>

                    </div>
                </>
            )}
        </div>
    );
}

export default Cart;
