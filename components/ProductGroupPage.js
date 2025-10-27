import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom'; 
import GroupsWidget from './GroupsWidget';
import ProductList from './ProductList';
import { allProducts, groups } from '../mockData';
import './ProductGroupPage.css'; 

export default function ProductGroupPage() {
  const { groupId } = useParams(); 
  const [productGroups] = useState(groups);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    const productsInGroup = allProducts.filter(p => p.groupId === groupId);
    setFilteredProducts(productsInGroup);
  }, [groupId]); 

  const currentGroup = groups.find(g => g.id === groupId);

  return (
    <div className="products-page-layout">
      <aside className="sidebar">
        {}
        <GroupsWidget groups={productGroups} />
      </aside>
      <section className="main-content">
        {}
        <h1 style={{ textAlign: 'center' }}>
          {currentGroup ? currentGroup.name : 'Група не знайдена'}
        </h1>
        {}
        <ProductList products={filteredProducts} />
      </section>
    </div>
  );
}
