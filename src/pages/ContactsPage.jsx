import { Link } from 'react-router-dom';
import { sendOrder } from '../api/productsApi';
import { CheckboxField, FormField } from '../components/FormField';
import PageHead from '../components/PageHead';
import { useForm } from '../hooks/useForm';
import { validateContactForm } from '../utils/formValidation';

const initialValues = { name: '', email: '', phone: '', topic: '', comment: '', agree: false };

function ContactsPage() {
  const form = useForm(initialValues, validateContactForm, sendOrder);
  const { values, errors, status } = form;

  return (
    <>
      <PageHead
        crumbs={[{ text: 'Главная', to: '/' }, { text: 'Контакты' }]}
        title="Контакты"
        lead="Приезжайте в мастерскую посмотреть столы вживую или напишите нам."
      />
      <div className="layout container">
        <section className="layout__main" aria-labelledby="feedback-title">
          <h2 className="section__title" id="feedback-title">Написать нам</h2>
          <form className="order-form order-form--wide" onSubmit={form.handleSubmit} noValidate>
            <div className="order-form__row">
              <FormField
                label="Имя"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={form.handleChange}
                error={errors.name}
              />
              <FormField
                label="E-mail"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={form.handleChange}
                error={errors.email}
              />
            </div>
            <div className="order-form__row">
              <FormField
                label="Телефон"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={form.handleChange}
                error={errors.phone}
              />
              <FormField
                label="Тема обращения"
                name="topic"
                as="select"
                value={values.topic}
                onChange={form.handleChange}
                error={errors.topic}
              >
                <option value="">Выберите тему</option>
                <option>Вопрос по заказу</option>
                <option>Нестандартный размер</option>
                <option>Гарантия и ремонт</option>
                <option>Другое</option>
              </FormField>
            </div>
            <FormField
              label="Сообщение"
              name="comment"
              as="textarea"
              rows="5"
              value={values.comment}
              onChange={form.handleChange}
              error={errors.comment}
            />
            <CheckboxField
              label="Согласен на обработку персональных данных"
              name="agree"
              checked={values.agree}
              onChange={form.handleChange}
              error={errors.agree}
            />
            <div className="order-form__actions">
              <button className="button" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Отправляем…' : 'Отправить сообщение'}
              </button>
            </div>
            {status === 'sent' && (
              <p className="order-form__message" role="status">
                Сообщение отправлено. Мы ответим на почту. Имя в сообщении: {form.sentName}.
              </p>
            )}
            {status === 'error' && (
              <p className="order-form__error" role="alert">Не удалось отправить сообщение. Попробуйте ещё раз.</p>
            )}
          </form>
        </section>
        <aside className="layout__aside note" aria-labelledby="contacts-note">
          <h2 className="note__title" id="contacts-note">Мастерская и шоурум</h2>
          <address className="note__address">
            Москва, ул. Столярная, 12<br />
            <a href="tel:+74950000000">+7 (495) 000-00-00</a><br />
            <a href="mailto:hello@verstak.example">hello@verstak.example</a>
          </address>
          <h3 className="note__subtitle">Часы работы</h3>
          <p className="note__text">Пн–Пт: 10:00–20:00<br />Сб–Вс: 11:00–18:00</p>
          <p className="note__text">Хотите заказать стол? <Link to="/order">Заполните заявку</Link>.</p>
        </aside>
      </div>
    </>
  );
}

export default ContactsPage;
