import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <div style={{marginTop: 50}}>Loading products from API (ensure Product Service is running on 3002)...</div>;
  }

  return (
    <div className="products-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <img src={product.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"} alt={product.name} className="product-img" />
          
          <div className="product-name">{product.name}</div>
          
          <div>
            <div className="product-rating">
              {product.rating} <Star size={12} fill="white" />
            </div>
            <span className="product-reviews">({product.reviews})</span>
          </div>
          
          <div className="product-price">₹{product.price.toLocaleString()}</div>
          
          <button className="add-to-cart-btn" onClick={() => onAddToCart(product)}>
            <ShoppingCart size={18} /> Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
