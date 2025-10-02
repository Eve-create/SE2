import React, { createContext, useState, useContext } from "react";

// create context but don't export it directly
const AddToCart = createContext();

export const AddToCartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // ✅ Add product
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  // ✅ Remove product
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // ✅ Update quantity
  const updateQuantity = (id, qty) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, qty) } : item
      )
    );
  };

  return (
    <AddToCart.Provider value={{ cart, addToCart, removeFromCart, updateQuantity }}>
      {children}
    </AddToCart.Provider>
  );
};

// hook to use AddToCart
export const useAddToCart = () => useContext(AddToCart);
