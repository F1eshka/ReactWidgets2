import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { allProducts } from '../mockData';
import { useAppContext } from '../context/AppContext';
import './Recommendations.css';

const shuffleArray = (array) => {
  return [...array].sort(() => Math.random() - 0.5);
};

export default function Recommendations({ currentProductId, currentGroupId }) {
  const { cart } = useAppContext();

  const recommendedProducts = useMemo(() => {
    const cartProductIds = new Set(cart.map(item => item.id));

    const availableProducts = allProducts.filter(p =>
      p.id !== currentProductId &&      
      p.stock > 0 &&                     
      !cartProductIds.has(p.id)          
    );

    const sameGroupProducts = availableProducts.filter(p => p.groupId === currentGroupId);
    const otherGroupProducts = availableProducts.filter(p => p.groupId !== currentGroupId);

    let recommendations = shuffleArray(sameGroupProducts);
    
    if (recommendations.length < 6) {
      const needed = 6 - recommendations.length;
      recommendations = [...recommendations, ...shuffleArray(otherGroupProducts).slice(0, needed)];
    }

    return recommendations.slice(0, 6); 

  }, [currentProductId, currentGroupId, cart]);

  if (recommendedProducts.length === 0) {
    return null; 
  }

  return (
    <div className="recommendations-section">
      <h2>Вас також може зацікавити</h2>
      <div className="recommendations-grid">
        {recommendedProducts.map(product => (
          <Link to={`/products/${product.id}`} key={product.id} className="reco-product-card">
            <img src={product.imageUrl} alt={product.name} className="reco-product-image" />
            <h3 className="reco-product-name">{product.name}</h3>
            <p className="reco-product-price">{product.price} грн</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
