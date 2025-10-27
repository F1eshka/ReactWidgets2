import React from 'react';
import { Link } from 'react-router-dom'; 
import './ProductList.css';

export default function ProductList({ products }) {
  return (
    <div className="product-grid">
      {products.map(product => (
        <Link to={`/products/${product.id}`} key={product.id} className="product-card-link">
          <div className="product-card">
            <img src={product.imageUrl} alt={product.name} className="product-image" />
            <h3 className="product-name">{product.name}</h3>
            <p className="product-price">{product.price} грн</p>
            {}
          </div>
        </Link>
      ))}
    </div>
  );
}

