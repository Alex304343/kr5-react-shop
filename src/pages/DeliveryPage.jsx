import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';

function DeliveryPage() {
  return (
    <>
      <PageHead
        crumbs={[{ text: 'Главная', to: '/' }, { text: 'Доставка' }]}
        title="Доставка и сборка"
        lead="Привозим стол в собранном виде или собираем на месте. Стоимость зависит от расстояния от МКАД."
      />
      <div className="layout container">
        <section className="layout__main" aria-labelledby="zones-title">
          <h2 className="section__title" id="zones-title">Стоимость и сроки</h2>
          <div className="table-wrapper" role="region" aria-label="Условия доставки по зонам" tabIndex={0}>
            <table className="data-table data-table--stack data-table--scroll">
              <caption className="data-table__caption">Условия доставки по зонам</caption>
              <thead>
                <tr><th scope="col">Зона</th><th scope="col">Срок</th><th scope="col">Доставка</th><th scope="col">Сборка</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Москва в пределах МКАД</th><td data-label="Срок">1–2 дня</td><td data-label="Доставка">бесплатно</td><td data-label="Сборка">бесплатно</td></tr>
                <tr><th scope="row">До 30 км от МКАД</th><td data-label="Срок">2–3 дня</td><td data-label="Доставка">1 500 ₽</td><td data-label="Сборка">бесплатно</td></tr>
                <tr><th scope="row">От 30 до 100 км</th><td data-label="Срок">3–5 дней</td><td data-label="Доставка">3 500 ₽</td><td data-label="Сборка">1 000 ₽</td></tr>
                <tr><th scope="row">Самовывоз из мастерской</th><td data-label="Срок">в день заказа</td><td data-label="Доставка">0 ₽</td><td data-label="Сборка">не нужна</td></tr>
              </tbody>
            </table>
          </div>

          <h2 className="section__title delivery__subtitle" id="care">Уход за столом</h2>
          <p className="delivery__text">Протирайте столешницу влажной тканью, а не мокрой. Раз в полгода наносите воск: набор идёт в комплекте. Горячее ставьте на подставку, даже если масло выдерживает 80 °C.</p>
        </section>

        <aside className="layout__aside note" aria-labelledby="delivery-note">
          <h2 className="note__title" id="delivery-note">Перед доставкой</h2>
          <ul className="note__list note__list--plain">
            <li>Проверьте ширину дверных проёмов: стол в собранном виде проходит в проём от 80 см.</li>
            <li>Освободите место для сборки примерно 2 × 2 м.</li>
            <li>Мы позвоним за час до приезда.</li>
          </ul>
          <Link className="button" to="/order">Оставить заявку</Link>
        </aside>
      </div>
    </>
  );
}

export default DeliveryPage;
