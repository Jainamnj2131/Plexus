import React from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';

const CategoryPage = () => {
  const { slug } = useParams();

  // Mock data
  const products = [
    { _id: '1', name: 'HD Dome Camera', slug: 'hd-dome-camera', price: 2500, image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=300', category: slug, countInStock: 10 },
  ];

  return (
    <div className="category-page container">
      <h2 className="section-title" style={{ textAlign: 'left', marginTop: '40px' }}>
        {slug.toUpperCase()} Products
      </h2>
      <div className="grid product-grid">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
