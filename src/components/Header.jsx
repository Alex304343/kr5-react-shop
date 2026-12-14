import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { assetUrl } from '../utils/productUtils';

// Пункты меню
const links = [
  ['/', 'Главная'],
  ['/catalog', 'Каталог'],
  ['/order', 'Заявка'],
  ['/cart', 'Корзина'],
  ['/delivery', 'Доставка'],
  ['/contacts', 'Контакты'],
];

function Header() {
  const { count } = useCart();

  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <Link className="site-header__logo" to="/">
          <img className="site-header__logo-mark" src={assetUrl('images/logo.svg')} alt="" width="36" height="21" />
          Верстак
        </Link>
        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            {links.map(([to, text]) => (
              <li className="site-nav__item" key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => 'site-nav__link' + (isActive ? ' site-nav__link--active' : '')}
                >
                  {text}
                  {to === '/cart' && <> <span className="site-nav__count">{count}</span></>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
