import ProductCard from './ProductCard';

// Сетка карточек. className нужен, чтобы на главной и в каталоге сетка была разной ширины.
function ProductList({ products, sizes, className = 'card-grid' }) {
  return (
    <div className={className}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} sizes={sizes} />
      ))}
    </div>
  );
}

export default ProductList;
