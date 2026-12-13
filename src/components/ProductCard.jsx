import { Link } from 'react-router-dom';
import AddToCartButton from './AddToCartButton';
import { categoryNames, formatPrice, imageProps } from '../utils/productUtils';

const badgeTexts = { hit: 'Хит', discount: 'Скидка', new: 'Новинка' };

// Одна карточка товара. Данные приходят через props.
function ProductCard({ product, sizes }) {
  let className = 'product-card';
  if (product.badge) className += ' product-card--' + product.badge;
  if (!product.isAvailable) className += ' product-card--sold-out';

  return (
    <article className={className}>
      {product.badge && (
        <span className={'product-card__badge product-card__badge--' + product.badge}>
          {badgeTexts[product.badge]}
        </span>
      )}
      <img
        className="product-card__image"
        {...imageProps(product.image, sizes)}
        alt={product.title}
        width="400"
        height="300"
        loading="lazy"
      />
      <div className="product-card__body">
        <p className="product-card__category">{categoryNames[product.category]}</p>
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__description">{product.description}</p>
        <p className="product-card__price">
          {formatPrice(product.price)}
          {product.oldPrice && (
            <>
              {' '}
              <s className="product-card__old-price">{formatPrice(product.oldPrice)}</s>
            </>
          )}
        </p>
        <div className="product-card__actions">
          <Link className="button button--secondary" to={'/catalog/' + product.id}>Подробнее</Link>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
