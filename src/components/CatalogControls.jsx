// Панель поиска, фильтра и сортировки. Сама ничего не хранит
// значения и обработчики приходят через props из CatalogPage.
function CatalogControls({ search, category, sort, onSearchChange, onCategoryChange, onSortChange, onReset }) {
  return (
    <aside className="filters" aria-labelledby="filters-title">
      <h2 className="filters__title" id="filters-title">Поиск и фильтры</h2>
      <form className="filters__form" onSubmit={(event) => event.preventDefault()}>
        <div className="filters__group">
          <label className="filters__legend" htmlFor="search-input">Название</label>
          <input
            className="filters__input"
            id="search-input"
            type="search"
            placeholder="Например, Рейка"
            autoComplete="off"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>
        <div className="filters__group">
          <label className="filters__legend" htmlFor="category-select">Тип стола</label>
          <select
            className="filters__select"
            id="category-select"
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <option value="all">Все</option>
            <option value="dining">Обеденные</option>
            <option value="desk">Письменные</option>
            <option value="coffee">Журнальные</option>
            <option value="bar">Барные</option>
          </select>
        </div>
        <div className="filters__group">
          <label className="filters__legend" htmlFor="sort-select">Сортировка</label>
          <select
            className="filters__select"
            id="sort-select"
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="default">По умолчанию</option>
            <option value="price-asc">Сначала дешёвые</option>
            <option value="price-desc">Сначала дорогие</option>
            <option value="title">По названию (А–Я)</option>
          </select>
        </div>
        <button className="button button--secondary filters__button" type="button" onClick={onReset}>
          Сбросить
        </button>
      </form>
    </aside>
  );
}

export default CatalogControls;
