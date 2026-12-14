import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function Layout() {
  const location = useLocation();

  // При переходе на другую страницу прокручиваем вверх 
  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      <a className="skip-link" href="#main">Перейти к содержимому</a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <a className="to-top" href="#top" aria-label="Наверх">↑</a>
    </>
  );
}

export default Layout;
