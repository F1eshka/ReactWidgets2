import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';
import './CartPage.css';

export default function CartPage() {
  const { cart, totalPrice, removeFromCart, promptClearCart } = useAppContext();

  if (cart.length === 0) {
    return (
      <div className="cart-page empty-cart">
        <h2>Ваш кошик порожній</h2>
        <p>Схоже, ви ще нічого не додали.</p>
        <Link to="/products" className="continue-shopping-btn">Перейти до товарів</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Ваш кошик</h2>
      <div className="cart-items-list">
        {cart.map(item => (
          <div key={item.cartItemId} className="cart-item"> {}
            <img src={item.imageUrl} alt={item.name} className="cart-item-image" />
            <div className="cart-item-details">
              <h3 className="cart-item-name">{item.name}</h3>
              <p className="cart-item-price">{item.price} грн</p>
            </div>
            <button
              onClick={() => removeFromCart(item.cartItemId)} 
              className="remove-item-btn"
            >
              Видалити
            </button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        {}
        <h3 className="total-price">Загальна сума: {totalPrice} грн</h3>
        <div className="cart-actions">
          <button
            onClick={promptClearCart} 
            className="clear-cart-btn"
          >
            Очистити кошик
          </button>
          <button className="checkout-btn">Оформити замовлення</button>
        </div>
      </div>
    </div>
  );
}

