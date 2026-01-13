import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (item) => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      console.warn("User belum login — alihkan ke login.");
      return false; 
    }
    setCart((prev) => {
      const existing = prev.find(
        (cartItem) => cartItem.item_id === item.item_id
      );

      if (existing) {
        return prev.map((cartItem) =>
          cartItem.item_id === item.item_id
            ? { ...cartItem, qty: cartItem.qty + 1 }
            : cartItem
        );
      }

      return [...prev, { ...item, qty: 1 }];
    });

    return true; 
  };

  const removeFromCart = (item_id) => {
    setCart((prev) => prev.filter((item) => item.item_id !== item_id));
  };

  const toggleCart = () => setIsCartOpen((prev) => !prev);

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        removeFromCart,
        isCartOpen,
        toggleCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
