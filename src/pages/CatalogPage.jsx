import { useState } from 'react';
import { Link } from 'react-router-dom';
import CatalogControls from '../components/CatalogControls';
import PageHead from '../components/PageHead';
import ProductList from '../components/ProductList';
import { ErrorMessage, Loader } from '../components/Status';
import { useProducts } from '../hooks/useProducts';
import { filterProducts, sortProducts } from '../utils/productUtils';

function CatalogPage() {
  const { products, loading, error, reload } = useProducts();

  // Значения поиска, фильтра и сортировки
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('default');

  // Сначала поиск и фильтр, потом сортировка
  const result = sortProducts(filterProducts(products, search, category), sort);

  function resetFilters() {
    setSearch('');
    setCategory('all');
    setSort('default');
  }

  let content;
  if (loading) {
    content = <Loader text="Загружаем каталог…" />;
  } else if (error) {
    content = <ErrorMessage message={error} onRetry={reload} />;
  } else if (result.length === 0) {
    content = (
      <div className="empty-state">
        <h3 className="empty-state__title">Ничего не найдено</h3>
        <p className="empty-state__text">Попробуйте другое название или выберите «Все» в типе стола.</p>
        <button className="button" type="button" onClick={resetFilters}>Сбросить фильтры</button>
        <Link className="empty-state__link" to="/order">Не нашли нужный стол? Оставьте заявку</Link>
      </div>
    );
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
          sort={sort}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onSortChange={setSort}
          onReset={resetFilters}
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
