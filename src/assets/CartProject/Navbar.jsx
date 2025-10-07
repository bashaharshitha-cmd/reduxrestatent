import React from 'react';
import './Nav.css';
import { FaHome, FaUtensils, FaShoppingCart } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function Navbar() {
  
  const { items } = useSelector((state) => state.cart); // get cart items from Redux
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0); // sum of quantities

  return (
    <div className="navbar">
      <div className="logo">
        <h1>Paradise</h1>
      </div>

      <Link to="/" className="nav-item">
        <FaHome className="icon" />
        <span>Home</span>
      </Link>

      <Link to="/menu" className="nav-item">
        <FaUtensils className="icon" />
        <span>Menu</span>
      </Link>

      <Link to="/cart" className="nav-item">
        <FaShoppingCart className="icon" />
        <span>Cart:
          {totalCount > 0 && <span className="cart-count">{totalCount}</span>} </span>
      </Link>
    </div>
  );
}

export default Navbar;
