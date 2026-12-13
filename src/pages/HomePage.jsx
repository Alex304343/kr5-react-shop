import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';
import { ErrorMessage, Loader } from '../components/Status';
import { useProducts } from '../hooks/useProducts';
import { assetUrl } from '../utils/productUtils';

function HomePage() {
  const { products, loading, error, reload } = useProducts();
  const popular = products.filter((product) => product.popular);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__inner container">
          <div className="hero__content">
            <h1 className="hero__title" id="hero-title">Столы, которые делают под вашу комнату</h1>
            <p className="hero__lead">Обеденные, письменные, журнальные и барные. Массив дуба и ясеня, масляное покрытие, размеры можно изменить на 10 см без доплаты.</p>
            <div className="hero__actions">
              <Link className="button" to="/catalog">Смотреть каталог</Link>
            </div>
          </div>
          <figure className="plan hero__plan">
            <div className="plan__board">
              <img className="plan__image" src={assetUrl('images/table-line.svg')} alt="Силуэт письменного стола в разрезе чертежа" />
            </div>
          </figure>
        </div>
      </section>

      <section className="section section--tinted" id="popular" aria-labelledby="popular-title">
        <div className="container">
          <div className="section__head">
            <h2 className="section__title" id="popular-title">Популярные столы</h2>
            <Link className="section__link" to="/catalog">Весь каталог</Link>
          </div>
          {loading && <Loader />}
          {error && <ErrorMessage message={error} onRetry={reload} />}
          {!loading && !error && (
            <ProductList
              products={popular}
              sizes="(min-width: 1024px) 33vw, (min-width: 600px) 46vw, 92vw"
            />
          )}
        </div>
      </section>

      <section className="section" id="reviews" aria-labelledby="reviews-title">
        <div className="container">
          <h2 className="section__title" id="reviews-title">Отзывы покупателей</h2>
          <div className="reviews">
            <figure className="review">
              <blockquote className="review__quote">Заказали «Тополь» на 180 см, потому что в нашу кухню стандартный не влезал. Привезли и собрали за час.</blockquote>
              <figcaption className="review__author">Марина, Химки</figcaption>
            </figure>
            <figure className="review">
              <blockquote className="review__quote">Работаю за «Рейкой» уже год. Столешница ровная, пахнет деревом, а не клеем.</blockquote>
              <figcaption className="review__author">Андрей, Москва</figcaption>
            </figure>
            <figure className="review">
              <blockquote className="review__quote">«Трансформер» в двухкомнатной квартире спасает: в обычные дни стоит у стены, в праздники сидит восемь человек.</blockquote>
              <figcaption className="review__author">Ольга, Мытищи</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
