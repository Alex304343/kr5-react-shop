import { useCart } from '../context/CartContext';

function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  if (!product.isAvailable) {
    return <button className="button" type="button" disabled>Нет в наличии</button>;
  }

  return (
    <button className="button" type="button" onClick={() => addToCart(product.id)}>
      В корзину
    </button>
  );
}

export default AddToCartButton;
