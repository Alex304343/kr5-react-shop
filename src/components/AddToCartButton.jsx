import { useState } from 'react';
import { useCart } from '../context/CartContext';

// Кнопка «В корзину». На секунду показывает Добавлено
function AddToCartButton({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!product.isAvailable) {
    return <button className="button" type="button" disabled>Нет в наличии</button>;
  }

  function handleClick() {
    addToCart(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <button className="button" type="button" onClick={handleClick}>
      {added ? 'Добавлено ✓' : 'В корзину'}
    </button>
  );
}

export default AddToCartButton;
