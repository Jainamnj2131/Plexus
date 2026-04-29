import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import './productdetail.css';

const ProductDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [quoteStatus, setQuoteStatus] = useState({ loading: false, success: false });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/api/products/${slug}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/login?redirect=checkout');
  };

  const handleRequestQuote = async () => {
    try {
      setQuoteStatus({ loading: true, success: false });
      // In a real app, this might open a modal for more info
      // For now, we'll send a quick inquiry if the user is logged in
      // or redirect to contact page with product info
      navigate(`/contact?product=${product.name}`);
    } catch (err) {
      setQuoteStatus({ loading: false, success: false });
    }
  };

  if (loading) return <div className="container mt-3">Loading product...</div>;
  if (error) return <div className="container mt-3 text-danger">Error: {error}</div>;
  if (!product) return <div className="container mt-3">Product not found.</div>;

  return (
    <div className="product-detail-page">
      <div className="container">
        <div className="breadcrumb">
          Home / Products / {product.category} / {product.name}
        </div>

        <div className="product-main">
          <div className="product-gallery">
            <div className="main-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="thumbnail-strip">
              <img src={product.image} alt="thumb" className="active" />
              <img src={product.image} alt="thumb" />
              <img src={product.image} alt="thumb" />
            </div>
          </div>

          <div className="product-info">
            <span className="info-category">{product.category}</span>
            <h1>{product.name}</h1>
            
            <div className="info-rating">
              <i className="ri-star-fill"></i>
              <i className="ri-star-fill"></i>
              <i className="ri-star-fill"></i>
              <i className="ri-star-fill"></i>
              <i className="ri-star-line"></i>
              <span>(No Reviews yet)</span>
            </div>

            <div className="info-price">₹{product.price.toLocaleString()}</div>
            
            <p className="info-description">{product.description}</p>

            <div className="info-stock">
              Status: <span className={product.countInStock > 0 ? 'text-success' : 'text-danger'}>
                {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {product.countInStock > 0 && (
              <div className="info-qty">
                <span>Quantity:</span>
                <div className="qty-selector">
                  <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(Math.min(product.countInStock, qty + 1))}>+</button>
                </div>
              </div>
            )}

            <div className="product-features-strip">
              <div className="feature-item">
                <i className="ri-shield-check-line"></i>
                <span>1Y Warranty</span>
              </div>
              <div className="feature-item">
                <i className="ri-customer-service-2-line"></i>
                <span>Expert Tech Support</span>
              </div>
              <div className="feature-item">
                <i className="ri-truck-line"></i>
                <span>Free Install</span>
              </div>
            </div>

            <div className="info-actions">
              <button 
                className="btn btn-primary" 
                onClick={handleAddToCart}
                disabled={product.countInStock === 0}
              >
                <i className="ri-shopping-cart-2-line"></i> Add to Cart
              </button>
              <button 
                className="btn btn-outline"
                onClick={handleBuyNow}
                disabled={product.countInStock === 0}
              >
                <i className="ri-flashlight-line"></i> Buy Now
              </button>
            </div>

            <div className="extra-actions">
              <a 
                href={`https://wa.me/919876543210?text=Hi, I am interested in ${product.name}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-btn"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <i className="ri-whatsapp-line"></i> Enquire on WhatsApp
              </a>
              <button className="text-btn" onClick={handleRequestQuote}>
                <i className="ri-file-list-3-line"></i> Request Bulk Quote
              </button>
            </div>
          </div>
        </div>

        <div className="product-tabs">
          <div className="tab-headers">
            <button className={activeTab === 'description' ? 'active' : ''} onClick={() => setActiveTab('description')}>Description</button>
            <button className={activeTab === 'specs' ? 'active' : ''} onClick={() => setActiveTab('specs')}>Specifications</button>
            <button className={activeTab === 'reviews' ? 'active' : ''} onClick={() => setActiveTab('reviews')}>Reviews</button>
          </div>
          <div className="tab-content">
            {activeTab === 'description' && (
              <div className="description-tab">
                <p>{product.description}</p>
              </div>
            )}
            {activeTab === 'specs' && (
              <div className="specs-tab">
                {product.specifications && product.specifications.length > 0 ? (
                  <table className="specs-table">
                    <tbody>
                      {product.specifications.map((spec, i) => (
                        <tr key={i}>
                          <td>{spec.key}</td>
                          <td>{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p>No specifications provided.</p>
                )}
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="reviews-tab">
                {product.reviews && product.reviews.length > 0 ? (
                  product.reviews.map((review) => (
                    <div key={review._id} className="review-item">
                      <strong>{review.name}</strong>
                      <div className="review-rating">
                        {[...Array(review.rating)].map((_, i) => <i key={i} className="ri-star-fill"></i>)}
                      </div>
                      <p>{review.comment}</p>
                    </div>
                  ))
                ) : (
                  <p>No reviews yet. Be the first to review!</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
