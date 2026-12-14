import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="site-footer__inner container">
        <section className="site-footer__col" aria-labelledby="footer-about">
          <h2 className="site-footer__title" id="footer-about">Верстак</h2>
          <p className="site-footer__text">Столы из массива, которые делают в мастерской под Москвой. Работаем с 2014 года.</p>
        </section>
        <nav className="site-footer__col" aria-labelledby="footer-links">
          <h2 className="site-footer__title" id="footer-links">На главной</h2>
          <ul className="site-footer__list">
            <li><Link className="site-footer__link" to="/#popular">Популярные столы</Link></li>
            <li><Link className="site-footer__link" to="/#reviews">Отзывы</Link></li>
            <li><Link className="site-footer__link" to="/#faq">Вопросы и ответы</Link></li>
          </ul>
        </nav>
        <section className="site-footer__col" aria-labelledby="footer-contacts">
          <h2 className="site-footer__title" id="footer-contacts">Контакты</h2>
          <address className="site-footer__text">
            Москва, ул. Столярная, 12<br />
            <a className="site-footer__link" href="tel:+74950000000">+7 (495) 000-00-00</a><br />
            <a className="site-footer__link" href="mailto:hello@verstak.example">hello@verstak.example</a>
          </address>
        </section>
      </div>
    </footer>
  );
}

export default Footer;
