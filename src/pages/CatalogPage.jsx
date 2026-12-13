import { useState } from 'react';
import CatalogControls from '../components/CatalogControls';
import PageHead from '../components/PageHead';
import ProductList from '../components/ProductList';
import { ErrorMessage, Loader } from '../components/Status';
import { useProducts } from '../hooks/useProducts';
import { filterProducts } from '../utils/productUtils';

function CatalogPage() {
  const { products, loading, error, reload } = useProducts();

  // Значения поиска и фильтра
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const result = filterProducts(products, search, category);
  console.log(result);

  let content;
  if (loading) {
    content = <Loader text="Загружаем каталог…" />;
  } else if (error) {
    content = <ErrorMessage message={error} onRetry={reload} />;
  } else if (result.length === 0) {
    content = <p>Ничего не найдено</p>;
  } else {
    content = (
      <>
        <p className="catalog__count" role="status">Найдено товаров: {result.length}</p>
        <ProductList
          products={result}
          className="card-grid card-grid--catalog"
          sizes="(min-width: 1024px) 24vw, (min-width: 600px) 46vw, 92vw"
        />
      </>
    );
  }

  return (
    <>
      <PageHead crumbs={[{ text: 'Главная', to: '/' }, { text: 'Каталог' }]} title="Каталог столов" />
      <div className="catalog container">
        <CatalogControls
          search={search}
          category={category}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
        />
        <section className="catalog__list" aria-labelledby="cards-title">
          <h2 className="visually-hidden" id="cards-title">Список столов</h2>
          {content}
        </section>
      </div>
    </>
  );
}

export default CatalogPage;
