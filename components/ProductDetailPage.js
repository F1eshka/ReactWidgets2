import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { allProducts } from '../mockData';
import { useAppContext } from '../context/AppContext';
import Recommendations from './Recommendations';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { productId } = useParams(); 
  const { addToCart } = useAppContext();

  const product = allProducts.find(p => p.id === parseInt(productId));

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Товар не знайдено</h2>
        <Link to="/products">Повернутися до каталогу</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="product-main-info">
        <img src={product.imageUrl} alt={product.name} className="product-detail-image" />
        <div className="product-details">
          <h1 className="product-detail-name">{product.name}</h1>
          <p className="product-detail-price">{product.price} грн</p>
          <p className="product-detail-stock">
            {product.stock > 0 ? `В наявності: ${product.stock} шт.` : 'Немає в наявності'}
          </p>
          <button 
            className="add-to-cart-btn-detail"
            onClick={() => addToCart(product)}
            disabled={product.stock === 0} 
          >
            {product.stock > 0 ? 'Додати в кошик' : 'Товар закінчився'}
          </button>
        </div>
      </div>
      
      {}
      <Recommendations currentProductId={product.id} currentGroupId={product.groupId} />
    </div>
  );
}
