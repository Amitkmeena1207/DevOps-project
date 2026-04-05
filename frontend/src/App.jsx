import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3002/products')
      .then(res => res.json())
      .then(data => {
        if (data.success) setProducts(data.data);
      })
      .catch(err => console.error("Error fetching products", err));
  }, []);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = async () => {
    if (user) {
      setUser(null);
      return;
    }
    try {
      const res = await fetch('http://localhost:3001/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: "GuestUser" })
      });
      const data = await res.json();
      if (data.success) {
        setUser({ username: "GuestUser", id: 1 });
        showNotification("Logged in successfully!");
      }
    } catch (err) {
      showNotification("Error logging in. Ensure User Service is running on port 3001.");
    }
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    showNotification(`Added ${product.name} to cart`);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
    showNotification('Item removed from cart');
  };

  const placeOrder = async () => {
    if (!user) {
      showNotification("Please login to place order");
      return;
    }
    if (cart.length === 0) return;

    try {
      // Create a batch order or individual order. Order service accepts one basically.
      const res = await fetch('http://localhost:3003/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, productId: cart[0].id })
      });
      const data = await res.json();
      if (data.success) {
        setCart([]);
        showNotification("Order placed successfully! Order ID: " + data.data.id);
      }
    } catch (err) {
      showNotification("Error placing order. Ensure Order Service is running on 3003.");
    }
  };

  return (
    <div>
      <Navbar user={user} cartCount={cart.length} onLogin={handleLogin} />
      
      <div className="container">
        <ProductList products={products} onAddToCart={addToCart} />
        <Cart cart={cart} onCheckout={placeOrder} onRemove={removeFromCart} />
      </div>

      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}
    </div>
  );
}

export default App;
