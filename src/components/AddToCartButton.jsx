import { useCart } from '../context/CartContext';

function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  return (
    <button className="button" type="button" onClick={() => addToCart(product.id)}>
      В корзину
    </button>
  );
}

export default AddToCartButton;
