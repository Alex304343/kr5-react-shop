import ProductCard from './ProductCard';

// Сетка карточек
function ProductList({ products, sizes }) {
  return (
    <div className="card-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} sizes={sizes} />
      ))}
    </div>
  );
}

export default ProductList;
