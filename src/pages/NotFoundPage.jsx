import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead';

// Страница 404: открывается для любого адреса, которого нет в маршрутах
function NotFoundPage() {
  return (
    <>
      <PageHead crumbs={[{ text: 'Главная', to: '/' }, { text: 'Страница не найдена' }]} />
      <div className="container">
        <div className="empty-state">
          <h1 className="empty-state__title">404 — страница не найдена</h1>
          <p className="empty-state__text">Такого адреса нет на сайте. Возможно, ссылка устарела или в ней опечатка.</p>
          <Link className="button" to="/">На главную</Link>
          <Link className="empty-state__link" to="/catalog">Перейти в каталог</Link>
        </div>
      </div>
    </>
  );
}

export default NotFoundPage;
