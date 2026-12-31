import React, { useState } from "react";
import "./Home.css";
import specialBiryani from "../Assets/special-biryani.jpg";

function Home({ onAddToCart }) {
  const [addedSpecial, setAddedSpecial] = useState(false);

  const handleOrderSpecial = () => {
    onAddToCart(
      { id: "special-1", item: "Hyderabadi Dum Biryani Combo", price: 249 },
      "Quick plate Special"
    );
    setAddedSpecial(true);
    setTimeout(() => setAddedSpecial(false), 1200);
  };

  return (
    <section id="home" className="home-section">
      {/* Left Content */}
      <div className="home-content">
        <span className="home-badge">🕒 Fast & Fresh Delivery</span>
        <h1>
          Good Food. <br />
          Good <span>Mood.</span>
        </h1>
        <p>
          Craving something delicious? Quick plate brings hot, freshly prepared
          meals from top local kitchens straight to your doorstep in minutes.
        </p>

        <div className="home-buttons">
          <a href="#services" className="btn-primary">Explore Services</a>
          <a href="#contact" className="btn-secondary">Contact Us</a>
        </div>

        <div className="home-highlights">
          <span>⚡ 30 Mins Delivery</span>
          <span className="divider-line">|</span>
          <span>★ 4.8 Rated</span>
          <span className="divider-line">|</span>
          <span>◎ 50+ Kitchens</span>
        </div>
      </div>

      {/* Right Today's Special Card */}
      <div className="home-card">
        <img
          src={specialBiryani}
          alt="Hyderabadi Dum Biryani Combo"
          className="special-img"
        />

        <div className="special-body">
          <div className="special-info">
            <h3>TODAY'S SPECIAL</h3>
            <p className="special-title">Hyderabadi Dum Biryani Combo</p>
            <p className="special-desc">
              Served with authentic mirchi ka salan, raita, and a complimentary dessert.
            </p>
          </div>

          <button
            type="button"
            onClick={handleOrderSpecial}
            className="special-order-btn"
          >
            {addedSpecial ? "✓ Added!" : "Order Now • ₹249"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Home;