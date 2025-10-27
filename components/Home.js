import React, { useState, useEffect } from 'react';
import './Home.css'; 

function Home() {
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    const mockProducts = [
        { id: 1, name: 'Ігрова миша', price: 1200, imageUrl: 'https://placehold.co/300x200/505050/ffffff?text=Mouse' },
        { id: 2, name: 'Механічна клавіатура', price: 2500, imageUrl: 'https://placehold.co/300x200/505050/ffffff?text=Keyboard' },
        { id: 3, name: 'Монітор 27"', price: 8000, imageUrl: 'https://placehold.co/300x200/505050/ffffff?text=Monitor' },
        { id: 4, name: 'Веб-камера HD', price: 950, imageUrl: 'https://placehold.co/300x200/505050/ffffff?text=Webcam' },
        { id: 5, name: 'Навушники', price: 3100, imageUrl: 'https://placehold.co/300x200/505050/ffffff?text=Headphones' },
        { id: 6, name: 'Килимок для миші', price: 400, imageUrl: 'https://placehold.co/300x200/505050/ffffff?text=Mousepad' },
    ];

    const productsWithRandomCount = mockProducts.map(product => ({
        ...product,
        inCartCount: Math.floor(Math.random() * 300)
    }));

    const sortedProducts = productsWithRandomCount.sort((a, b) => b.inCartCount - a.inCartCount);

    setTopProducts(sortedProducts);

  }, []); 

  return (
    <div>
      <h1>Головна сторінка</h1>
      
      {}

      <div className="top-sales-section">
        <h2>Топ продажів</h2>
        <div className="product-grid">
          {topProducts.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.imageUrl} alt={product.name} className="product-image" />
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">{product.price} грн</p>
              <p className="product-incart">У кошиках: {product.inCartCount}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;

