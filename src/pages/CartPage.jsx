import { useState } from 'react';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import PageHead from '../components/PageHead';
import { ErrorMessage, Loader } from '../components/Status';
import { useCart } from '../context/CartContext';
import { useProducts } from '../hooks/useProducts';
import { formatPrice } from '../utils/productUtils';

function CartPage() {
  const { items, changeQuantity, removeFromCart, clearCart } = useCart();
  const { products, loading, error, reload } = useProducts();

  const rows = items
    .map((item) => ({ product: products.find((product) => product.id === item.id), quantity: item.quantity }))
    .filter((row) => row.product);

  const totalCount = rows.reduce((sum, row) => sum + row.quantity, 0);
  const subtotal = rows.reduce((sum, row) => sum + row.product.price * row.quantity, 0);

  let content;
  if (items.length === 0) {
    content = (
      <div className="empty-state">
        <h3 className="empty-state__title">В корзине пока пусто</h3>
        <p className="empty-state__text">Выберите стол в каталоге, и он появится здесь.</p>
        <Link className="button" to="/catalog">Перейти в каталог</Link>
      </div>
    );
  } else if (loading) {
    content = <Loader text="Загружаем корзину…" />;
  } else if (error) {
    content = <ErrorMessage message={error} onRetry={reload} />;
  } else {
    content = (
      <ul className="cart-list">
        {rows.map((row) => (
          <CartItem
            key={row.product.id}
            product={row.product}
            quantity={row.quantity}
            onMinus={() => changeQuantity(row.product.id, -1)}
            onPlus={() => changeQuantity(row.product.id, 1)}
            onRemove={() => removeFromCart(row.product.id)}
          />
        ))}
      </ul>
    );
  }

  const showSummary = items.length > 0 && !loading && !error;

  return (
    <>
      <PageHead crumbs={[{ text: 'Главная', to: '/' }, { text: 'Корзина' }]} title="Корзина" />
      <div className="layout container">
        <section className="layout__main" aria-labelledby="cart-title">
          <h2 className="visually-hidden" id="cart-title">Товары в корзине</h2>
          {content}
        </section>

        {showSummary && (
          <aside className="layout__aside note" aria-labelledby="summary-title">
            <h2 className="note__title" id="summary-title">Ваш заказ</h2>
            <p className="cart-summary__row"><span>Товаров</span> <span>{totalCount}</span></p>
            <p className="cart-summary__row"><span>Сумма</span> <span>{formatPrice(subtotal)}</span></p>
            <p className="cart-summary__row cart-summary__row--total">
              <span>Итого</span> <span>{formatPrice(subtotal)}</span>
            </p>
            <div className="cart-summary__actions">
              <Link className="button" to="/order">Оформить заявку</Link>
              <button className="button button--secondary" type="button" onClick={clearCart}>Очистить корзину</button>
            </div>
          </aside>
        )}
      </div>
    </>
  );
}

export default CartPage;
