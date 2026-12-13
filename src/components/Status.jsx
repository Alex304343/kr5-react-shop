// Сообщения о загрузке и ошибке данных

export function Loader({ text = 'Загрузка…' }) {
  return <p className="loader" role="status">{text}</p>;
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="empty-state" role="alert">
      <h3 className="empty-state__title">Не удалось загрузить данные</h3>
      <p className="empty-state__text">{message}</p>
      <button className="button" type="button" onClick={onRetry}>Повторить</button>
    </div>
  );
}
