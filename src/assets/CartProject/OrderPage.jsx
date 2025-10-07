// src/components/OrderPage.jsx
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { clearCart } from "./Redux/cartSlice";
import { useNavigate } from "react-router-dom";
import "./OrderPage.css";

const OrderPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !address || !password) {
      alert("Please fill all fields!");
      return;
    }

    // Clear cart and show success
    dispatch(clearCart());
    setSuccess(true);

    // Redirect back to menu after 3s
    setTimeout(() => {
      setSuccess(false);
      navigate("/");
    }, 3000);
  };

  return (
    <div className="order-page">
      <div className="order-card">
        {success ? (
          <div className="success-msg">
            <h2>🎉{name} Order Placed Successfully!</h2>
            <p>Thank you for your order. You will receive it soon!</p>
          </div>
        ) : (
          <>
            <h2>📝 Enter Your Details</h2>
            <p className="subtitle">
              Fill your information to complete the order
            </p>
            <form className="order-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <span>👤</span>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="input-group">
                <span>📧</span>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="input-group">
                <span>🏠</span>
                <input
                  type="text"
                  placeholder="Address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
              <div className="input-group">
                <span>🔒</span>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button type="submit" className="submit-btn">
                Place Order ✅
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default OrderPage;
