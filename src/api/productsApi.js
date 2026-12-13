const PRODUCTS_URL = import.meta.env.BASE_URL + 'products.json';

// Загружает все товары
export async function getProducts() {
  const response = await fetch(PRODUCTS_URL);
  return response.json();
}
