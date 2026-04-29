import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './productdetail.css';

const ProductDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const mockProducts = [
    { 
      _id: '1', 
      name: 'HD Dome Security Camera', 
      slug: 'hd-dome-camera', 
      price: 2500, 
      image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600', 
      category: 'CCTV', 
      countInStock: 10,
      description: 'Professional HD Dome Camera with night vision and motion detection. Perfect for indoor security monitoring.',
      specifications: [
        { key: 'Resolution', value: '1080p Full HD' },
        { key: 'Night Vision', value: 'Up to 30m' },
        { key: 'Weatherproof', value: 'IP66' },
      ],
      reviews: [{ _id: '1', name: 'John Doe', rating: 5, comment: 'Great camera!' }]
    },
    { 
      _id: '2', 
      name: 'Digital Intercom System', 
      slug: 'digital-intercom', 
      price: 4500, 
      image: 'https://images.unsplash.com/photo-1587574293340-e0011c4e8ef9?auto=format&fit=crop&w=600', 
      category: 'Intercom', 
      countInStock: 5,
      description: 'Crystal clear audio and video intercom for secure entry management.',
      specifications: [
        { key: 'Display', value: '7 inch LCD' },
        { key: 'Cabling', value: '2-Wire System' },
      ],
      reviews: []
    },
    { 
      _id: '3', 
      name: 'IP PBX System', 
      slug: 'ip-pbx-system', 
      price: 12000, 
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600', 
      category: 'EPABX', 
      countInStock: 0,
      description: 'Scalable IP PBX system for medium to large business communications.',
      specifications: [
        { key: 'Users', value: 'Up to 100' },
        { key: 'Protocols', value: 'SIP, H.323' },
      ],
      reviews: []
    },
    { 
      _id: '4', 
      name: 'Biometric Reader', 
      slug: 'biometric-reader', 
      price: 8500, 
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600', 
      category: 'Security', 
      countInStock: 8,
      description: 'Fast and secure biometric fingerprint reader for access control.',
      specifications: [
        { key: 'Sensor', value: 'Optical' },
        { key: 'Capacity', value: '3000 Users' },
      ],
      reviews: []
    },
  ];

  const product = mockProducts.find(p => p.slug === slug) || mockProducts[0];

  const handleAddToCart = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/login?redirect=checkout');
  };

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
              <span>(1 Review)</span>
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
              <button className="text-btn"><i className="ri-whatsapp-line"></i> Enquire on WhatsApp</button>
              <button className="text-btn"><i className="ri-file-list-3-line"></i> Request Bulk Quote</button>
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
                <p>Additional details about the product and its benefits for security and communication needs.</p>
              </div>
            )}
            {activeTab === 'specs' && (
              <div className="specs-tab">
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
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="reviews-tab">
                {product.reviews.map((review) => (
                  <div key={review._id} className="review-item">
                    <strong>{review.name}</strong>
                    <div className="review-rating">
                      {[...Array(review.rating)].map((_, i) => <i key={i} className="ri-star-fill"></i>)}
                    </div>
                    <p>{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
