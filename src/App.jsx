import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './assets/CartProject/Navbar';
import Home from './assets/CartProject/Home';
import Menu from './assets/CartProject/Menu';
import Cart from './assets/CartProject/Cart';
import OrderPage from './assets/CartProject/OrderPage';
import './App.css';

function App() {
  

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />       {/* Home page */}
        <Route path="/menu" element={<Menu />} />   {/* Menu page */}
        <Route path="/cart" element={<Cart />} />  
          <Route path="/order" element={<OrderPage />} />  {/* Cart page */}
      </Routes>
    </div>
  );
}

export default App;

  

