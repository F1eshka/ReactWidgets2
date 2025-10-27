import React from 'react';
import { useAppContext } from '../context/AppContext';
import './Modal.css';

// Ми можемо повторно використати логіку стилів з Notification.js
// Пріоритетні стилі
const priorityStyles = {
  confirm: 'btn-confirm',
  cancel: 'btn-cancel',
  danger: 'btn-danger',
};
// Запасні стилі (додамо третій, про всяк випадок)
const fallbackStyles = ['btn-style-0', 'btn-style-1', 'btn-style-2'];

export default function Modal() {
  const { modal, hideModal } = useAppContext();

  // Якщо в глобальному стані немає конфігурації для модалки - нічого не рендеримо
  if (!modal) {
    return null;
  }

  // Дістаємо конфігурацію. За замовчуванням - 0 кнопок
  const { title, message, buttons = [] } = modal;

  const handleButtonClick = (action) => {
    // 1. Виконуємо дію, яку передали в кнопку
    if (typeof action === 'function') {
      action();
    }
    // 2. ЗАВЖДИ закриваємо модальне вікно після натискання
    hideModal();
  };

  return (
    // 1. Backdrop (затемнений фон)
    // При кліку на фон - закриваємо вікно
    <div className="modal-backdrop" onClick={hideModal}>
      {/* 2. Контент модального вікна */}
      {/* e.stopPropagation() зупиняє клік, щоб він не "провалився" до backdrop */}
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* 3. Опціональний заголовок */}
        {title && <h2 className="modal-title">{title}</h2>}

        {/* 4. Основне повідомлення */}
        <div className="modal-message">
          <p>{message}</p>
        </div>

        {/* 5. Футер з кнопками (тільки якщо вони є) */}
        {buttons.length > 0 && (
          <div className="modal-footer">
            {buttons.map((button, index) => {
              // --- Логіка вибору стилю (як у Notification.js) ---
              let buttonClass = '';
              if (button.status && priorityStyles[button.status]) {
                buttonClass = priorityStyles[button.status];
              } else {
                // Використовуємо оператор % (остача від ділення)
                buttonClass = fallbackStyles[index % fallbackStyles.length];
              }

              return (
                <button
                  key={index}
                  className={`modal-button ${buttonClass}`}
                  onClick={() => handleButtonClick(button.action)}
                >
                  {button.text}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
