import React, { useState } from 'react';
import './App.css'; 
import Home from './components/Home';
import About from './components/About';
import Calculator from './components/Calculator';
import LoginPage from './components/LoginPage';
import ProductsPage from './components/ProductsPage';
import CartPage from './components/CartPage';
import ProductDetailPage from './components/ProductDetailPage';
import ProductGroupPage from './components/ProductGroupPage'; 
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useAppContext } from './context/AppContext';
import Notification from './components/Notification';
import Modal from './components/Modal'; 

function RegisterScreen() {
  return <h1 style={{ textAlign: 'center' }}>Сторінка Реєстрації</h1>;
}

const MenuIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    fill="currentColor"
    viewBox="0 0 16 16"
  >
    <path
      fillRule="evenodd"
      d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"
    />
  </svg>
);

const CartIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
    fill="currentColor"
    viewBox="0 0 16 16"
  >
    <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l1.313 7h8.17l1.313-7H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
  </svg>
);

function MobileHeader({ onMenuClick, onLoginClick, onRegisterClick }) {
  return (
    <header className="mobile-header">
      <button onClick={onMenuClick} className="mobile-icon-button">
        <MenuIcon />
      </button>
      <span className="mobile-header-title">Мій Додаток</span>
      <div className="mobile-header-buttons">
        <button onClick={onLoginClick} className="mobile-auth-button">
          Вхід
        </button>
        <button onClick={onRegisterClick} className="mobile-auth-button">
          Реєстрація
        </button>
      </div>
    </header>
  );
}

function MobileDrawer({ isOpen, onClose }) {
  return (
    <>
      {isOpen && <div className="mobile-backdrop" onClick={onClose} />}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <nav className="mobile-drawer-nav">
          <Link to="/" className="mobile-drawer-link" onClick={onClose}>
            Головна
          </Link>
          <Link to="/products" className="mobile-drawer-link" onClick={onClose}>
            Товари
          </Link>
          <Link to="/about" className="mobile-drawer-link" onClick={onClose}>
            Про нас
          </Link>
          <Link to="/calculator" className="mobile-drawer-link" onClick={onClose}>
            Калькулятор
          </Link>
        </nav>
      </div>
    </>
  );
}

function App() {
  const { cart } = useAppContext();
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="App">
      <MobileHeader
        onMenuClick={() => setIsDrawerOpen(true)}
        onLoginClick={() => navigate('/login')}
        onRegisterClick={() => navigate('/register')}
      />
      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />

      <hr style={{ margin: 0 }} />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:productId" element={<ProductDetailPage />} />
          <Route path="/products/group/:groupId" element={<ProductGroupPage />} /> {}
          <Route path="/about" element={<About />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/register" element={<RegisterScreen />} />
        </Routes>
      </main>

      <Link to="/cart" className="cart-widget-link-global">
        <div className="cart-widget">
          <CartIcon />
          {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
        </div>
      </Link>

      <Notification />
      <Modal />
    </div>
  );
}

export default App;

