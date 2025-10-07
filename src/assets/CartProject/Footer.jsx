import React, { useState } from "react";
import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";
import "./Footer.css";

const reviews = [
  {
    id: 1,
    name: "Aarav",
    comment: "Amazing food and great service!",
    image: "/Images/user1.png",
  },
  {
    id: 2,
    name: "Priya",
    comment: "Best place for weekend dinners. Loved it!",
    image: "/Images/user3.png",
  },
  {
    id: 3,
    name: "Rahul",
    comment: "Delicious menu and cozy ambience.",
    image: "/Images/user2.png",
  },
];

function Footer() {
  const [name, setName] = useState("");
  const [booked, setBooked] = useState(false);

  const handleBook = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Please enter your name!");
      return;
    }
    setBooked(true);
    setTimeout(() => setBooked(false), 2000);
    setName("");
  };

  return (
    <div className="rev-footer-container">
      {/* Reviews Section */}
      <section className="reviews">
        <h2>❤️ Customer Reviews</h2>
        <div className="review-list">
          {reviews.map((rev) => (
            <div className="review-card" key={rev.id}>
              <img src={rev.image} alt={rev.name} />
              <h4>{rev.name}</h4>
              <p>"{rev.comment}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* Book Table Section */}
      <section className="booking">
        <h2>📅 Book a Table</h2>
        {booked ? (
          <p className="success">✅ Table booked successfully!</p>
        ) : (
          <form onSubmit={handleBook}>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button type="submit">Book Table</button>
          </form>
        )}
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <p>📞 +91 98765 43210 | ✉️ contact@foodiehub.com</p>
        <p>
          🌐 Follow us:
          <span className="social-icons">
            <FaInstagram className="icon insta" />
            <FaFacebook className="icon fb" />
            <FaWhatsapp className="icon wa" />
          </span>
        </p>
        <p>📍 123 Food Street, Gourmet City, India</p>
        <p>© 2025 FoodieHub</p>
      </footer>
    </div>
  );
}

export default Footer;
