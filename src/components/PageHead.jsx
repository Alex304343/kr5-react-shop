import { Link } from 'react-router-dom';

// Заголовок внутренней страницы
function PageHead({ crumbs, title, lead }) {
  return (
    <div className="page-head">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <ol className="breadcrumbs__list">
            {crumbs.map((crumb) =>
              crumb.to ? (
                <li className="breadcrumbs__item" key={crumb.text}>
                  <Link className="breadcrumbs__link" to={crumb.to}>{crumb.text}</Link>
                </li>
              ) : (
                <li className="breadcrumbs__item" key={crumb.text} aria-current="page">{crumb.text}</li>
              )
            )}
          </ol>
        </nav>
        {title && <h1 className="page-head__title">{title}</h1>}
        {lead && <p className="page-head__lead">{lead}</p>}
      </div>
    </div>
  );
}

export default PageHead;
