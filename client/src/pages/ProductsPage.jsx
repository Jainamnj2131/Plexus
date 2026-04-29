import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/product/ProductCard';
import '../styles/products.css';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState(50000);

  const mockProducts = [
    { _id: '1', name: 'HD Dome Camera', slug: 'hd-dome-camera', price: 2500, image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=300', category: 'CCTV', countInStock: 10 },
    { _id: '2', name: 'Digital Intercom', slug: 'digital-intercom', price: 4500, image: 'https://images.unsplash.com/photo-1587574293340-e0011c4e8ef9?auto=format&fit=crop&w=300', category: 'Intercom', countInStock: 5 },
    { _id: '3', name: 'IP PBX System', slug: 'ip-pbx-system', price: 12000, image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=300', category: 'EPABX', countInStock: 0 },
    { _id: '4', name: 'Biometric Reader', slug: 'biometric-reader', price: 8500, image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=300', category: 'Security', countInStock: 8 },
  ];

  useEffect(() => {
    // In real app, fetch from API
    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
    setLoading(false);
  }, []);

  useEffect(() => {
    let result = products;

    // Filter by Search
    if (search) {
      result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }

    // Filter by Categories
    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    // Filter by Price
    result = result.filter(p => p.price <= priceRange);

    setFilteredProducts(result);
  }, [search, selectedCategories, priceRange, products]);

  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-header">
          <h1>All Products</h1>
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <i className="ri-search-line"></i>
          </div>
        </div>

        <div className="products-layout">
          <aside className="filters-sidebar">
            <div className="filter-group">
              <h4>Categories</h4>
              <ul>
                {['CCTV', 'Intercom', 'EPABX', 'Security'].map(cat => (
                  <li key={cat}>
                    <input 
                      type="checkbox" 
                      id={cat} 
                      checked={selectedCategories.includes(cat)}
                      onChange={() => handleCategoryChange(cat)}
                    /> 
                    <label htmlFor={cat}>{cat} Systems</label>
                  </li>
                ))}
              </ul>
            </div>
            <div className="filter-group">
              <h4>Price Range (Up to ₹{priceRange.toLocaleString()})</h4>
              <input 
                type="range" 
                min="0" 
                max="50000" 
                step="500"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
              />
              <div className="flex justify-between">
                <span>₹0</span>
                <span>₹50,000</span>
              </div>
            </div>
          </aside>

          <div className="products-grid-container">
            {loading ? (
              <p>Loading products...</p>
            ) : filteredProducts.length === 0 ? (
              <p>No products found matching your filters.</p>
            ) : (
              <div className="grid product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
