import { useSearchParams } from 'react-router-dom';
import { sendOrder } from '../api/productsApi';
import { CheckboxField, FormField } from '../components/FormField';
import PageHead from '../components/PageHead';
import { useForm } from '../hooks/useForm';
import { useProducts } from '../hooks/useProducts';
import { validateOrderForm } from '../utils/formValidation';

function OrderPage() {
  // Со страницы товара приходим по ссылке /order?product=3
  const [searchParams] = useSearchParams();
  const { products } = useProducts();

  const form = useForm(
    {
      name: '',
      email: '',
      phone: '',
      product: searchParams.get('product') || '',
      comment: '',
      agree: false,
    },
    validateOrderForm,
    sendOrder
  );
  const { values, errors, status } = form;

  return (
    <>
      <PageHead
        crumbs={[{ text: 'Главная', to: '/' }, { text: 'Заявка' }]}
        title="Заявка на стол"
        lead="Расскажите, какой стол нужен. Мы уточним размеры и пришлём расчёт на почту."
      />
      <div className="layout container">
        <section className="layout__main" aria-labelledby="form-title">
          <h2 className="visually-hidden" id="form-title">Форма заявки</h2>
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
                placeholder="name@example.com"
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
                placeholder="+7 900 000-00-00"
                value={values.phone}
                onChange={form.handleChange}
                error={errors.phone}
              />
              <FormField
                label="Какой стол интересует"
                name="product"
                as="select"
                value={values.product}
                onChange={form.handleChange}
                error={errors.product}
              >
                <option value="">Выберите модель</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>{product.title}</option>
                ))}
                <option value="other">Нужен другой, расскажу в комментарии</option>
              </FormField>
            </div>
            <FormField
              label="Комментарий"
              name="comment"
              as="textarea"
              rows="5"
              placeholder="Нужные размеры, цвет масла, адрес доставки"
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
                {status === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
              </button>
              <button className="button button--secondary" type="button" onClick={form.reset}>Очистить</button>
            </div>
            {status === 'sent' && (
              <p className="order-form__message" role="status">
                Спасибо, заявка принята. Ответим на почту в течение рабочего дня. Имя в заявке: {form.sentName}.
              </p>
            )}
            {status === 'error' && (
              <p className="order-form__error" role="alert">Не удалось отправить заявку. Попробуйте ещё раз.</p>
            )}
          </form>
        </section>
        <aside className="layout__aside note" aria-labelledby="note-title">
          <h2 className="note__title" id="note-title">Что будет дальше</h2>
          <ol className="note__list">
            <li>Мы свяжемся с вами и уточним размеры.</li>
            <li>Пришлём расчёт и образцы масла.</li>
            <li>После предоплаты 30% запустим стол в работу.</li>
            <li>Привезём и соберём стол в согласованный день.</li>
          </ol>
          <p className="note__text">Нужна помощь с заполнением? Позвоните: <a href="tel:+74950000000">+7 (495) 000-00-00</a>.</p>
        </aside>
      </div>
    </>
  );
}

export default OrderPage;
