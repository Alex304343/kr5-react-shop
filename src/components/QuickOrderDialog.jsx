import { useEffect, useRef } from 'react';
import { sendOrder } from '../api/productsApi';
import { useForm } from '../hooks/useForm';
import { validateQuickForm } from '../utils/formValidation';
import { CheckboxField, FormField } from './FormField';

const initialValues = { name: '', phone: '', agree: false };

// Модальное окно «Быстрая заявка» на странице товара (элемент <dialog>)
function QuickOrderDialog({ open, onClose, product }) {
  const dialogRef = useRef(null);
  const form = useForm(initialValues, validateQuickForm, (values) =>
    sendOrder({ ...values, product: product.title })
  );

  // Открываем и закрываем окно когда меняется open
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      dialog.showModal();
    }
    if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) {
      form.reset(); // при закрытии очищаем форму и сообщения
    }
  }, [open]);

  return (
    <dialog
      className="quick-dialog"
      ref={dialogRef}
      aria-labelledby="quick-title"
      onClose={onClose}
      onClick={(event) => {
        // клик по тёмному фону закрывает окно
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="quick-dialog__inner">
        <button className="quick-dialog__close" type="button" onClick={onClose} aria-label="Закрыть окно">×</button>
        <h2 className="quick-dialog__title" id="quick-title">Быстрая заявка на «{product.title}»</h2>
        <p className="quick-dialog__text">Оставьте телефон, и мастер перезвонит в течение рабочего дня.</p>
        <form className="order-form" onSubmit={form.handleSubmit} noValidate>
          <FormField
            label="Имя"
            name="name"
            type="text"
            autoComplete="name"
            value={form.values.name}
            onChange={form.handleChange}
            error={form.errors.name}
          />
          <FormField
            label="Телефон"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+7 900 000-00-00"
            value={form.values.phone}
            onChange={form.handleChange}
            error={form.errors.phone}
          />
          <CheckboxField
            label="Согласен на обработку персональных данных"
            name="agree"
            checked={form.values.agree}
            onChange={form.handleChange}
            error={form.errors.agree}
          />
          <div className="order-form__actions">
            <button className="button" type="submit" disabled={form.status === 'sending'}>
              {form.status === 'sending' ? 'Отправляем…' : 'Отправить'}
            </button>
            <button className="button button--secondary" type="button" onClick={onClose}>Отмена</button>
          </div>
          {form.status === 'sent' && (
            <p className="order-form__message" role="status">
              Заявка отправлена. Мы перезвоним в течение рабочего дня.
            </p>
          )}
          {form.status === 'error' && (
            <p className="order-form__error" role="alert">Не удалось отправить заявку. Попробуйте ещё раз.</p>
          )}
        </form>
      </div>
    </dialog>
  );
}

export default QuickOrderDialog;
