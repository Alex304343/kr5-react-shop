import { useState } from 'react';

// Общая логика формы: значения, ошибки, отправка.
export function useForm(initialValues, validate, send) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [sentName, setSentName] = useState('');

  // Одно поле изменилось
  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    const newValue = type === 'checkbox' ? checked : value;
    const newValues = { ...values, [name]: newValue };
    setValues(newValues);
    if (status === 'sent') setStatus('idle');

    // Если у поля уже показана ошибка, проверяем его заново
    if (errors[name]) {
      setErrors({ ...errors, [name]: validate(newValues)[name] });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate(values);
    setErrors(newErrors);

    // Есть ошибки: ставим фокус на первое неверное поле и не отправляем
    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) {
      document.getElementById('field-' + firstInvalid)?.focus();
      return;
    }

    setStatus('sending');
    try {
      await send(values);
      setSentName(values.name.trim());
      setValues(initialValues);
      setStatus('sent');
    } catch (err) {
      setStatus('error');
    }
  }

  function reset() {
    setValues(initialValues);
    setErrors({});
    setStatus('idle');
  }

  return { values, errors, status, sentName, handleChange, handleSubmit, reset };
}
