import { createContext, useContext, useEffect, useState } from 'react';

const CART_KEY = 'verstak-cart';
const CartContext = createContext(null);

// Корзина — массив [{ id: 1, quantity: 2 }, ]
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    if (Array.isArray(saved)) {
      return saved.filter((item) => item.quantity > 0);
    }
  } catch (error) {
    // в localStorage мусор 
  }
  return [];
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  // Любое изменение корзины сохраняем в localStorage
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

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
        .filter((item) => item.quantity > 0)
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
