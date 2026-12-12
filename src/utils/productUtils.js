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
