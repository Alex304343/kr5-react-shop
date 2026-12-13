// Вспомогательные функции для работы с товарами

export const categoryNames = {
  desk: 'Письменные',
  dining: 'Обеденные',
  coffee: 'Журнальные',
  bar: 'Барные',
};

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
