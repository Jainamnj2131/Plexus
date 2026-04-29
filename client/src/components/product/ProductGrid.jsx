import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';

const ProductGrid = ({ category, limit, keyword }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Build URL with query params if needed
        let url = '/api/products';
        if (keyword) {
          url += `?keyword=${keyword}`;
        }
        
        const { data } = await axios.get(url);
        
        let filteredData = data;
        
        // Filter by category if prop is provided
        if (category) {
          filteredData = data.filter(p => 
            p.category.toLowerCase() === category.toLowerCase()
          );
        }

        // Limit the number of products if prop is provided
        if (limit) {
          filteredData = filteredData.slice(0, limit);
        }

        setProducts(filteredData);
        setLoading(false);
        console.log('Fetched products:', filteredData); // Debug log as requested
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, limit, keyword]);

  if (loading) return (
    <div className="flex-center w-full" style={{ minHeight: '300px' }}>
      <p className="text-secondary">Searching for products...</p>
    </div>
  );
  
  if (error) return (
    <div className="flex-center w-full" style={{ minHeight: '300px' }}>
      <p className="text-danger">Error: {error}</p>
    </div>
  );
  
  if (products.length === 0) return (
    <div className="flex-center w-full" style={{ minHeight: '300px' }}>
      <p className="text-secondary">No products available at the moment.</p>
    </div>
  );

  return (
    <div className="grid product-grid">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
