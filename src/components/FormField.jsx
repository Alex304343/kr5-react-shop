// Поле формы: подпись, элемент ввода и текст ошибки.
export function FormField({ label, name, error, as: Tag = 'input', children, ...props }) {
  const id = 'field-' + name;
  let className = 'order-form__input';
  if (Tag === 'textarea') className += ' order-form__input--textarea';
  if (error) className += ' order-form__input--invalid';

  return (
    <div className="order-form__field">
      <label className="order-form__label" htmlFor={id}>{label}</label>
      <Tag
        id={id}
        name={name}
        className={className}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? id + '-error' : undefined}
        {...props}
      >
        {children}
      </Tag>
      {error && <p className="order-form__error" id={id + '-error'}>{error}</p>}
    </div>
  );
}

// Флажок Согласен на обработку данных
export function CheckboxField({ label, name, error, checked, onChange }) {
  const id = 'field-' + name;
  return (
    <div className="order-form__field order-form__field--check">
      <input
        className="order-form__checkbox"
        id={id}
        name={name}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? id + '-error' : undefined}
      />
      <label className="order-form__check-label" htmlFor={id}>{label}</label>
      {error && <p className="order-form__error" id={id + '-error'}>{error}</p>}
    </div>
  );
}
