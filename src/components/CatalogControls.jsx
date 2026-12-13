// Панель поиска и фильтра. Значения приходят через props
function CatalogControls({ search, category, onSearchChange, onCategoryChange }) {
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
      </form>
    </aside>
  );
}

export default CatalogControls;
