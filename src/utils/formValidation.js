// Проверки полей формы. Каждая функция возвращает текст ошибки или '' если всё верно

const REQUIRED = 'Заполните это поле.';

export function checkName(value) {
  const text = value.trim();
  if (text === '') return REQUIRED;
  if (text.length < 2) return 'Имя должно быть не короче 2 букв.';
  return '';
}

export function checkEmail(value) {
  const text = value.trim();
  if (text === '') return REQUIRED;
  if (!/^\S+@\S+\.\S+$/.test(text)) return 'Введите e-mail в формате name@example.com.';
  return '';
}

// Телефон: считаем только цифры, нужно от 10 до 11
export function checkPhone(value) {
  const text = value.trim();
  if (text === '') return REQUIRED;
  const digits = text.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 11) return 'Введите телефон: от 10 до 11 цифр.';
  return '';
}

export function checkSelect(value) {
  return value === '' ? 'Выберите вариант из списка.' : '';
}

export function checkAgree(checked) {
  return checked ? '' : 'Нужно согласие на обработку данных.';
}

export function validateOrderForm(values) {
  const checks = {
    name: checkName(values.name),
    email: checkEmail(values.email),
    phone: checkPhone(values.phone),
    product: checkSelect(values.product),
    agree: checkAgree(values.agree),
  };
  const errors = {};
  for (const key in checks) {
    if (checks[key]) {
      errors[key] = checks[key];
    }
  }
  return errors;
}
