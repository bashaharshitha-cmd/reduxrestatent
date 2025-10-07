import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increaseQty, decreaseQty, removeFromCart, clearCart } from './Redux/cartSlice';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const { items, total } = useSelector(state => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (items.length === 0)
    return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Cart is empty 🛒</h2>;

  return (
    <div className="cart-container">
      {items.map(item => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.title || item.name} />
          <div className="item-details">
            <h4>{item.title || item.name}</h4>
            <p>₹{item.price}</p>
            <div className="quantity">
              <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
            </div>
            <button className="remove" onClick={() => dispatch(removeFromCart(item.id))}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
      <button className="order-btn" onClick={() => navigate('/order')}>
        Place Order ✅
      </button>
      <button className="clear-btn" onClick={() => dispatch(clearCart())}>
        Clear Cart 🗑️
      </button>
    </div>
  );
};

export default Cart;
