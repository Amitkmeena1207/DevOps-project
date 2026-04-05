import React from 'react';

import { Trash2 } from 'lucide-react';

function Cart({ cart, onCheckout, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="sidebar">
      <div className="cart-title">PRICE DETAILS</div>
      
      {cart.length === 0 ? (
        <div style={{textAlign: 'center', margin: '40px 0'}}>
          <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt="Empty Cart" style={{width: 150}} />
          <p style={{marginTop: 20}}>Your cart is empty!</p>
        </div>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart-item" style={{alignItems: 'center'}}>
              <span style={{flex: 1}}>{item.name.substring(0, 20)}...</span>
              <span style={{fontWeight: 'bold', marginRight: '10px'}}>₹{item.price.toLocaleString()}</span>
              <button 
                onClick={() => onRemove(index)}
                style={{background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', display: 'flex'}}
                title="Remove item"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          
          <div className="cart-item">
            <span>Delivery Charges</span>
            <span style={{color: 'var(--success)'}}>Free</span>
          </div>
          
          <div className="cart-total">
            <span>Total Amount</span>
            <span>₹{total.toLocaleString()}</span>
          </div>

          <button className="checkout-btn" onClick={onCheckout}>
            PLACE ORDER
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
