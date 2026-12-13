const PRODUCTS_URL = import.meta.env.BASE_URL + 'products.json';

// Загружает все товары
export async function getProducts() {
  const response = await fetch(PRODUCTS_URL);
  if (!response.ok) {
    throw new Error('Не удалось загрузить товары (код ' + response.status + ').');
  }
  return response.json();
}
