import React from 'react';
import { useParams } from 'react-router-dom';
import ProductGrid from '../components/product/ProductGrid';

const CategoryPage = () => {
  const { slug } = useParams();

  return (
    <div className="category-page container">
      <h2 className="section-title" style={{ textAlign: 'left', marginTop: '40px' }}>
        {slug.toUpperCase()} Products
      </h2>
      <ProductGrid category={slug} />
    </div>
  );
};

export default CategoryPage;
