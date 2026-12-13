import { assetUrl, formatPrice } from '../utils/productUtils';

// Одна строка корзины. Количество и кнопки управляются через props.
function CartItem({ product, quantity, onMinus, onPlus, onRemove }) {
  return (
    <li className="cart-item">
      <img
        className="cart-item__image"
        src={assetUrl('images/' + product.image + '-400.webp')}
        alt=""
        width="400"
        height="300"
      />
      <div>
        <h3 className="cart-item__title">{product.title}</h3>
        <p className="cart-item__price">
          {formatPrice(product.price)} × {quantity} = {formatPrice(product.price * quantity)}
        </p>
        <div className="cart-item__controls">
          <button
            className="button button--secondary cart-item__button"
            type="button"
            onClick={onMinus}
            aria-label={'Убавить: ' + product.title}
          >−</button>
          <span className="cart-item__quantity">{quantity}</span>
          <button
            className="button button--secondary cart-item__button"
            type="button"
            onClick={onPlus}
            aria-label={'Добавить: ' + product.title}
          >+</button>
          <button
            className="button button--secondary"
            type="button"
            onClick={onRemove}
            aria-label={'Удалить из корзины: ' + product.title}
          >Удалить</button>
        </div>
      </div>
    </li>
  );
}

export default CartItem;
