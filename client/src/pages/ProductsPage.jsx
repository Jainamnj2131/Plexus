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

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/api/products');
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
        console.log('Fetched all products:', data);
      } catch (err) {
        console.error('Error fetching products:', err);
        setLoading(false);
      }
    };
    fetchProducts();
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
