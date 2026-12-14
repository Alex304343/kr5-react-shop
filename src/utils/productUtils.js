// Вспомогательные функции для работы с товарами

export const categoryNames = {
  desk: 'Письменные',
  dining: 'Обеденные',
  coffee: 'Журнальные',
  bar: 'Барные',
};

// Промокоды: код -> скидка в процентах
export const promoCodes = { STOL10: 10, DUB5: 5 };

// 14900 -> «14 900 ₽»
export function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽';
}

// Адрес картинки с учётом base из vite.config.js
export function assetUrl(path) {
  return import.meta.env.BASE_URL + path;
}

// Свойства <img> для картинки в трёх размерах WebP
export function imageProps(name, sizes) {
  const base = assetUrl('images/' + name);
  return {
    src: base + '-800.webp',
    srcSet: base + '-400.webp 400w, ' + base + '-800.webp 800w, ' + base + '-1200.webp 1200w',
    sizes: sizes,
  };
}

// Поиск по названию и фильтр по категории
export function filterProducts(products, search, category) {
  const query = search.trim().toLowerCase();
  return products.filter((product) => {
    const matchesTitle = product.title.toLowerCase().includes(query);
    const matchesCategory = category === 'all' || product.category === category;
    return matchesTitle && matchesCategory;
  });
}

// Сортировка. Сортируем копию, исходный массив не меняется.
export function sortProducts(products, sortType) {
  const copy = [...products];
  if (sortType === 'price-asc') {
    copy.sort((a, b) => a.price - b.price);
  } else if (sortType === 'price-desc') {
    copy.sort((a, b) => b.price - a.price);
  } else if (sortType === 'title') {
    copy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }
  return copy;
}
