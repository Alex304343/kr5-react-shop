import { Link } from 'react-router-dom';
import { categoryNames, formatPrice, imageProps } from '../utils/productUtils';

// Одна карточка товара. Данные приходят через props.
function ProductCard({ product, sizes }) {
  return (
    <article className="product-card">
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
        </p>
        <div className="product-card__actions">
          <Link className="button button--secondary" to={'/catalog/' + product.id}>Подробнее</Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
