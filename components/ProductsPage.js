import React, { useState } from 'react';
import GroupsWidget from './GroupsWidget';
import ProductList from './ProductList';
import { allProducts, groups } from '../mockData'; 
import './ProductsPage.css';

export default function ProductsPage() {
  const [products, setProducts] = useState(allProducts);
  const [productGroups, setProductGroups] = useState(groups);

  return (
    <div className="products-page-layout">
      <aside className="sidebar">
        <GroupsWidget groups={productGroups} />
      </aside>
      <section className="main-content">
        <ProductList products={products} />
      </section>
    </div>
  );
}

