import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';

// Загружает список товаров и следит за состояниями loading / error
// reload() — повторная загрузка (кнопка Повторить)
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false; 
    setLoading(true);
    setError('');

    getProducts()
      .then((data) => {
        if (!ignore) setProducts(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [attempt]);

  function reload() {
    setAttempt((value) => value + 1);
  }

  return { products, loading, error, reload };
}
