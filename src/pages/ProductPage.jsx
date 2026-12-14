import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import AddToCartButton from '../components/AddToCartButton';
import PageHead from '../components/PageHead';
import QuickOrderDialog from '../components/QuickOrderDialog';
import { ErrorMessage, Loader } from '../components/Status';
import { categoryNames, formatPrice, imageProps } from '../utils/productUtils';

function ProductPage() {
  const { productId } = useParams(); // число из адреса /catalog/:productId
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Загружаем товар при открытии страницы и при смене id в адресе
  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError('');
    setProduct(null);

    getProductById(productId)
      .then((data) => {
        if (!ignore) setProduct(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [productId, attempt]);

  if (loading) {
    return (
      <>
        <PageHead crumbs={[{ text: 'Главная', to: '/' }, { text: 'Каталог', to: '/catalog' }, { text: 'Загрузка…' }]} />
        <div className="container"><Loader /></div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <PageHead crumbs={[{ text: 'Главная', to: '/' }, { text: 'Каталог', to: '/catalog' }, { text: 'Ошибка' }]} />
        <div className="container">
          <ErrorMessage message={error} onRetry={() => setAttempt(attempt + 1)} />
        </div>
      </>
    );
  }

  // Товара с таким id нет
  if (!product) {
    return (
      <>
        <PageHead crumbs={[{ text: 'Главная', to: '/' }, { text: 'Каталог', to: '/catalog' }, { text: 'Товар не найден' }]} />
        <div className="container">
          <div className="empty-state">
            <h1 className="empty-state__title">Товар не найден</h1>
            <p className="empty-state__text">Товара с номером «{productId}» нет в каталоге. Возможно, он снят с продажи.</p>
            <Link className="button" to="/catalog">Вернуться в каталог</Link>
          </div>
        </div>
      </>
    );
  }

  const image = imageProps(product.image, '(min-width: 1024px) 55vw, 92vw');

  return (
    <>
      <PageHead
        crumbs={[{ text: 'Главная', to: '/' }, { text: 'Каталог', to: '/catalog' }, { text: product.title }]}
      />

      <div className="product container">
        <section className="product__gallery" aria-label="Фотографии">
          <img className="product__main-image" {...image} alt={product.title} width="400" height="300" />
          {product.gallery && (
            <ul className="product__thumbs">
              {product.gallery.map((photo) => (
                <li key={photo.image}>
                  <img
                    className="product__thumb"
                    {...imageProps(photo.image, '(min-width: 768px) 25vw, 45vw')}
                    alt={photo.alt}
                    width="400"
                    height="300"
                    loading="lazy"
                  />
                </li>
              ))}
            </ul>
          )}
        </section>

        <article className="product__info">
          <p className="product__category">{categoryNames[product.category]}</p>
          <h1 className="product__title">{product.title}</h1>
          <p className="product__description">{product.fullDescription || product.description}</p>
          <p className="product__rating">Рейтинг: {product.rating} из 5</p>
          <p className={product.isAvailable ? 'stock' : 'stock stock--out'}>
            {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
          </p>
          <p className="product__price">
            {formatPrice(product.price)}{' '}
            {product.oldPrice && <s className="product-card__old-price">{formatPrice(product.oldPrice)}</s>}{' '}
            <span className="product__price-note">с доставкой по Москве</span>
          </p>
          <div className="product__actions">
            <AddToCartButton product={product} />
            <button className="button" type="button" onClick={() => setDialogOpen(true)}>Быстрая заявка</button>
            <Link className="button button--secondary" to={'/order?product=' + product.id}>Полная заявка</Link>
            <Link className="button button--secondary" to="/catalog">← В каталог</Link>
          </div>
        </article>

        <aside className="product__aside" aria-labelledby="aside-title">
          <h2 className="product__aside-title" id="aside-title">Что входит в цену</h2>
          <ul className="product__aside-list">
            <li>Сборка на месте</li>
            <li>Подъём на этаж</li>
            <li>Гарантия 5 лет</li>
            <li>Мебельный воск в подарок</li>
          </ul>
          <Link className="product__aside-link" to="/delivery">Условия доставки</Link>
        </aside>
      </div>

      <section className="section" aria-labelledby="specs-title">
        <div className="container container--narrow">
          <h2 className="section__title" id="specs-title">Характеристики</h2>
          <div className="table-wrapper" role="region" aria-label={'Характеристики: ' + product.title} tabIndex={0}>
            <table className="data-table">
              <caption className="data-table__caption">Технические характеристики: {product.title}</caption>
              <thead>
                <tr><th scope="col">Параметр</th><th scope="col">Значение</th></tr>
              </thead>
              <tbody>
                {product.specs.map(([name, value]) => (
                  <tr key={name}><th scope="row">{name}</th><td>{value}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {product.plans && (
        <section className="section section--tinted" aria-labelledby="plans-title">
          <div className="container container--narrow">
            <h2 className="section__title" id="plans-title">Комплектации</h2>
            <div className="table-wrapper" role="region" aria-label={'Сравнение комплектаций: ' + product.title} tabIndex={0}>
              <table className="data-table data-table--compare data-table--stack data-table--scroll">
                <caption className="data-table__caption">Сравнение комплектаций: {product.title}</caption>
                <thead>
                  <tr>
                    <th scope="col">Что входит</th>
                    {product.plans.columns.map((column) => (
                      <th scope="col" key={column}>{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {product.plans.rows.map(([name, ...values]) => (
                    <tr key={name}>
                      <th scope="row">{name}</th>
                      {values.map((value, index) => (
                        <td data-label={product.plans.columns[index]} key={index}>{value}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <QuickOrderDialog key={product.id} open={dialogOpen} onClose={() => setDialogOpen(false)} product={product} />
    </>
  );
}

export default ProductPage;
