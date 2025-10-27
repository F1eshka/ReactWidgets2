import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [notificationQueue, setNotificationQueue] = useState([]);
  const [modal, setModal] = useState(null); 

  const showNotification = (newNotification) => {
    if (notificationQueue.length > 0 && notificationQueue[0].message === newNotification.message) {
      setNotificationQueue(prev => [{ ...prev[0], hiding: true }]);
      
      setTimeout(() => {
        setNotificationQueue([newNotification]);
      }, 300); 
    } else {
      setNotificationQueue(prev => [...prev, newNotification]);
    }
  };

  const removeFirstNotification = () => {
    setNotificationQueue(prev => prev.slice(1));
  };
  

  const login = (userData) => {
    setUser(userData);
    showNotification({ type: 'success', message: `Вітаємо, ${userData.name}!` });
  };
  
  const addToCart = (product) => {
    if (!user) {
      showNotification({
        type: 'auth',
        message: 'Будь ласка, увійдіть в акаунт, щоб додати товар.',
        buttons: [{ text: 'Увійти', action: '/login' }]
      });
      return;
    }
    
    const cartItem = { ...product, cartItemId: Date.now() + Math.random() };
    setCart(prevCart => [...prevCart, cartItem]);
    setTotalPrice(prevTotal => prevTotal + product.price);
    
    showNotification({
      type: 'success',
      message: `Товар "${product.name}" додано до кошику.`,
      buttons: [ { text: 'До кошику', action: '/cart' }, { text: 'Продовжити', action: 'close' } ]
    });
  };

  const removeFromCart = (cartItemId) => {
    const itemToRemove = cart.find(item => item.cartItemId === cartItemId);
    if (itemToRemove) {
      setTotalPrice(prevTotal => prevTotal - itemToRemove.price);
    }
    setCart(prevCart => prevCart.filter(item => item.cartItemId !== cartItemId));
  };
  
  const confirmClearCart = () => {
    setCart([]);
    setTotalPrice(0);
    showNotification({ type: 'success', message: 'Кошик успішно очищено.' });
  };

  
  const showModal = (modalConfig) => {
    setModal(modalConfig);
  };

  const hideModal = () => {
    setModal(null);
  };

 
  const promptClearCart = () => {
    showModal({
      title: 'Підтвердження',
      message: `Ви підтверджуєте видалення кошику з ${cart.length} товарами на ${totalPrice} грн?`,
      buttons: [
        { text: 'Так, видалити', action: confirmClearCart, status: 'danger' },
    
        { text: 'Ні, скасувати', action: () => {}, status: 'cancel' } 
      ]
    });
  };

  const value = {
    user, cart, totalPrice,
    notification: notificationQueue[0],
    modal, 
    showModal, 
    hideModal, 
    login,
    addToCart,
    promptClearCart, 
    logout: () => { setUser(null); setCart([]); setTotalPrice(0); },
    removeFromCart,
    hideNotification: removeFirstNotification, 
  };

return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  return useContext(AppContext);
}

