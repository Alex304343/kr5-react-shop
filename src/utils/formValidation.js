// Проверки полей форм. Каждая функция возвращает текст ошибки или '' (если всё верно).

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
export function checkPhone(value, isRequired = true) {
  const text = value.trim();
  if (text === '') return isRequired ? REQUIRED : '';
  const digits = text.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 11) return 'Введите телефон: от 10 до 11 цифр.';
  return '';
}

export function checkSelect(value) {
  return value === '' ? 'Выберите вариант из списка.' : '';
}

export function checkRequired(value) {
  return value.trim() === '' ? REQUIRED : '';
}

export function checkAgree(checked) {
  return checked ? '' : 'Нужно согласие на обработку данных.';
}

// Убирает из объекта пустые строки, остаются только настоящие ошибки
function onlyErrors(errors) {
  const result = {};
  for (const name in errors) {
    if (errors[name] !== '') {
      result[name] = errors[name];
    }
  }
  return result;
}

// Форма заявки (страница «Заявка»)
export function validateOrderForm(values) {
  return onlyErrors({
    name: checkName(values.name),
    email: checkEmail(values.email),
    phone: checkPhone(values.phone),
    product: checkSelect(values.product),
    agree: checkAgree(values.agree),
  });
}

// Форма обратной связи (страница «Контакты»)
export function validateContactForm(values) {
  return onlyErrors({
    name: checkName(values.name),
    email: checkEmail(values.email),
    phone: checkPhone(values.phone, false),
    topic: checkSelect(values.topic),
    comment: checkRequired(values.comment),
    agree: checkAgree(values.agree),
  });
}

// Быстрая заявка в окне на странице товара
export function validateQuickForm(values) {
  return onlyErrors({
    name: checkName(values.name),
    phone: checkPhone(values.phone),
    agree: checkAgree(values.agree),
  });
}
