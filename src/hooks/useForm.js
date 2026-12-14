import { useState } from 'react';

// Общая логика формы: значения, ошибки, отправка
export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    const newValue = type === 'checkbox' ? checked : value;
    const newValues = { ...values, [name]: newValue };
    setValues(newValues);
    setSent(false);

    // если у поля уже показана ошибка, проверяем его заново
    if (errors[name]) {
      setErrors({ ...errors, [name]: validate(newValues)[name] });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate(values);
    setErrors(newErrors);

    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) {
      document.getElementById('field-' + firstInvalid)?.focus();
      return;
    }

    console.log(values);
    setSent(true);
    setValues(initialValues);
  }

  return { values, errors, sent, handleChange, handleSubmit };
}
