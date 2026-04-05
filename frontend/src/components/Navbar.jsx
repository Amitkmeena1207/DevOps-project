import React from 'react';
import { ShoppingCart, LogIn, ChevronDown, Search } from 'lucide-react';

function Navbar({ user, cartCount, onLogin }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        Flip<span>cart</span><i>Plus</i>
      </div>
      
      <div className="nav-search">
        <input type="text" placeholder="Search for products, brands and more" />
      </div>

      <div className="nav-actions">
        {user ? (
          <button className="nav-btn" onClick={onLogin}>
            {user.username} <ChevronDown size={16} />
          </button>
        ) : (
          <button className="nav-btn login-btn" onClick={onLogin}>
            Login
          </button>
        )}
        
        <button className="nav-btn">
          Become a Seller
        </button>
        
        <button className="nav-btn">
          More <ChevronDown size={16} />
        </button>

        <button className="nav-btn">
          <div className="cart-btn-wrapper">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </div>
          <span>Cart</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
