export async function getProducts() {
  const response = await fetch('/products.json');
  return response.json();
}
