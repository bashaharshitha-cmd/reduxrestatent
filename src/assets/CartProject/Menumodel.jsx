// MenuItem.jsx
import React, { useState } from "react";
import { useDispatch } from "react-redux";

import { addToCart } from "./Redux/cartSlice";
import "./Menu.css";

function Menumodel({ item }) {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="menu-item">
        <img
          src={item.image}
          alt={item.name}
          onClick={() => setShowModal(true)}
        />
        <h4>{item.name}</h4>
        <p>₹{item.price}</p>
        <button onClick={() => dispatch(addToCart(item))}>Add to Cart 🛒</button>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" >
            <img src={item.image} alt={item.name} className="modal-img" />
            <h2>{item.name}</h2>
            <p>Price: ₹{item.price}</p>
            <button
              onClick={() => {
                dispatch(addToCart(item));
                setShowModal(false);
              }}
            >
              Add to Cart 🛒
            </button>
            <button className="close-btn" onClick={() => setShowModal(false)}>
              Close
            </button><i class="fa fa-deviantart" aria-hidden="true"></i>
          </div>
        </div>
      )}
    </>
  );
}

export default Menumodel;
