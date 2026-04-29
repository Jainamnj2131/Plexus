import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(
    localStorage.getItem('cartItems')
      ? JSON.parse(localStorage.getItem('cartItems'))
      : []
  );

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, qty = 1) => {
    const existItem = cartItems.find((x) => x._id === product._id);

    if (existItem) {
      setCartItems(
        cartItems.map((x) =>
          x._id === existItem._id 
            ? { ...existItem, qty: existItem.qty + Number(qty) } 
            : x
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, qty: Number(qty) }]);
    }
  };

  const updateCartQty = (id, qty) => {
    setCartItems(
      cartItems.map((x) => (x._id === id ? { ...x, qty: Math.max(1, Number(qty)) } : x))
    );
  };

  const incrementCartQty = (id) => {
    setCartItems(
      cartItems.map((x) => (x._id === id ? { ...x, qty: x.qty + 1 } : x))
    );
  };

  const decrementCartQty = (id) => {
    setCartItems(
      cartItems.map((x) => (x._id === id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))
    );
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((x) => x._id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const taxPrice = Number((0.18 * itemsPrice).toFixed(2));
  const shippingPrice = itemsPrice > 5000 ? 0 : 100;
  const totalPrice = Number((itemsPrice + taxPrice + shippingPrice).toFixed(2));

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateCartQty,
        incrementCartQty,
        decrementCartQty,
        removeFromCart,
        clearCart,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
