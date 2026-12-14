const PRODUCTS_URL = import.meta.env.BASE_URL + 'products.json';

// Загружает все товары
export async function getProducts() {
  const response = await fetch(PRODUCTS_URL);
  if (!response.ok) {
    throw new Error('Не удалось загрузить товары (код ' + response.status + ').');
  }
  return response.json();
}

// Возвращает один товар или null, если такого id нет
export async function getProductById(productId) {
  const products = await getProducts();
  return products.find((product) => product.id === Number(productId)) || null;
}

// Имитация отправки заявки. Позже здесь будет fetch с методом POST.
export async function sendOrder(data) {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { ok: true, data };
}
