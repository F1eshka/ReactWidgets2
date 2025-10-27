import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './Notification.css';

const priorityStyles = {
  confirm: 'btn-confirm',
  cancel: 'btn-cancel',
  danger: 'btn-danger',
};
const fallbackStyles = ['btn-style-0', 'btn-style-1'];

export default function Notification() {
  const { notification, hideNotification } = useAppContext();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (notification && !notification.hiding) {
      setIsVisible(true);
      
      const isConfirmOrAuth = notification.type === 'confirm' || notification.type === 'auth';
      if (!isConfirmOrAuth && !notification.buttons) { 
        const timer = setTimeout(() => {
          setIsVisible(false);
        }, 4000);
        return () => clearTimeout(timer);
      }
    } else {
      setIsVisible(false);
    }
  }, [notification]);

  const handleTransitionEnd = () => {
    if (!isVisible && notification) {
      hideNotification();
    }
  };
  
  const handleButtonClick = (action) => {
    if (typeof action === 'function') {
      action();
    } else if (action === 'close') {
      setIsVisible(false);
    } else if (action.startsWith('/')) {
      setIsVisible(false);
      setTimeout(() => {
        navigate(action);
      }, 300);
    }
  };

  if (!notification) {
    return null;
  }

  const notificationClasses = `notification ${notification.type} ${isVisible ? 'visible' : ''}`;

  return (
    <div className={notificationClasses} onTransitionEnd={handleTransitionEnd}>
      <p>{notification.message}</p>
      {notification.buttons && (
        <div className="notification-buttons">
          {notification.buttons.map((button, index) => {
            let buttonClass = '';
            
            if (button.status && priorityStyles[button.status]) {
              buttonClass = priorityStyles[button.status];
            } else {
              buttonClass = fallbackStyles[index % fallbackStyles.length];
            }

            return (
              <button
                key={index}
                className={`notification-button ${buttonClass}`}
                onClick={() => handleButtonClick(button.action)}
              >
                {button.text}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

