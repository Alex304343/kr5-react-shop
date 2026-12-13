import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  function addToCart(id) {
    setItems((prev) => {
      const found = prev.find((item) => item.id === id);
      if (found) {
        return prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [...prev, { id: id, quantity: 1 }];
    });
  }

  // Если количество стало 0, товар удаляется
  function changeQuantity(id, change) {
    setItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + change } : item))
    );
  }

  function removeFromCart(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function clearCart() {
    setItems([]);
  }

  // Сколько штук в корзине
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  const value = { items, count, addToCart, changeQuantity, removeFromCart, clearCart };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
