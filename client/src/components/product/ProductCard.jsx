import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './productcard.css';

const ProductCard = ({ product }) => {
  const { _id, name, slug, price, image, category, countInStock } = product;
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <div className="product-card card">
      <div className="product-image">
        <img src={image} alt={name} />
      </div>
      <div className="product-info">
        <span className="product-category">{category}</span>
        <Link to={`/product/${slug}`} className="product-name">
          {name}
        </Link>
        <div className="product-price">₹{price.toLocaleString()}</div>
        
        <div className={`stock-status ${countInStock > 0 ? 'in-stock' : 'out-of-stock'}`}>
          <i className="ri-checkbox-circle-line"></i> {countInStock > 0 ? 'In Stock' : 'Out of Stock'}
        </div>

        <div className="product-actions">
          <button 
            className="btn btn-primary add-to-cart"
            disabled={countInStock === 0}
            onClick={handleAddToCart}
          >
            <i className="ri-shopping-cart-2-line"></i> Add
          </button>
          <Link to={`/product/${slug}`} className="btn btn-outline view-btn">
            View
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
