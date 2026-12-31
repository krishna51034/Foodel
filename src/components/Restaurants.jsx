import React, { useState } from "react";
import "./Restaurants.css";

import biryaniImg from "../Assets/special-biryani.jpg";
import dosaImg from "../Assets/Dosa.jpg";
import burgerImg from "../Assets/Burger.jpg";
import dalImg from "../Assets/Dhal-makhani.jpg";
import kunafaImg from "../Assets/Kunafa.jpg";

const cravings = [
  { label: "All Kitchens", value: "All", icon: "🍽️" },
  { label: "Late-Night Cravings", value: "Late-Night", icon: "🌙" },
  { label: "Under 20 Mins", value: "Fast", icon: "⚡" },
  { label: "Homestyle Comfort", value: "Comfort", icon: "🍲" },
  { label: "Weekend Feast", value: "Feast", icon: "🔥" },
  { label: "Sweet Tooth", value: "Dessert", icon: "🍨" },
];

const kitchensData = [
  {
    id: 1,
    name: "Copper Handi Cloud Kitchen",
    badge: "🔥 Bestseller • Wood-Fired",
    time: "22 mins",
    rating: "4.7",
    specialty: "Slow-Cooked Dum & Charcoal Grills",
    area: "Madhapur",
    category: "Feast",
    image: biryaniImg,
    menu: [
      { id: "m1", item: "Zafrani Mutton Dum Biryani", price: 329 },
      { id: "m2", item: "Paneer Tikka Charcoal Platter", price: 249 },
      { id: "m3", item: "Double Ka Meetha", price: 119 },
    ],
  },
  {
    id: 2,
    name: "Tawa & Podi Express",
    badge: "⚡ 15-Min Dispatch",
    time: "15 mins",
    rating: "4.6",
    specialty: "Crisp Ghee Dosas & Filter Brews",
    area: "Jubilee Hills",
    category: "Fast",
    image: dosaImg,
    menu: [
      { id: "m4", item: "Karam Podi Ghee Roast Dosa", price: 139 },
      { id: "m5", item: "Button Idli in Sambar Bowl", price: 99 },
      { id: "m6", item: "Kumbakonam Filter Coffee", price: 69 },
    ],
  },
  {
    id: 3,
    name: "Midnight Smash & Melt",
    badge: "🌙 Open Till 3 AM",
    time: "25 mins",
    rating: "4.5",
    specialty: "Double-Seared Burgers & Loaded Fries",
    area: "Gachibowli",
    category: "Late-Night",
    image: burgerImg,
    menu: [
      { id: "m7", item: "Truffle Double Smash Burger", price: 279 },
      { id: "m8", item: "Peri-Peri Cheese Loaded Fries", price: 159 },
      { id: "m9", item: "Belgian Dark Choco Shake", price: 169 },
    ],
  },
  {
    id: 4,
    name: "Claypot Comforts",
    badge: "🌿 Zero Preservatives",
    time: "18 mins",
    rating: "4.8",
    specialty: "Homestyle Curries, Khichdi & Phulkas",
    area: "Kondapur",
    category: "Comfort",
    image: dalImg,
    menu: [
      { id: "m10", item: "Dal Makhani & 3 Butter Phulkas", price: 199 },
      { id: "m11", item: "Ghee Tadka Moong Dal Khichdi", price: 179 },
      { id: "m12", item: "Roasted Jeera Chaas", price: 59 },
    ],
  },
  {
    id: 5,
    name: "Cardamom & Crumb",
    badge: "✨ Top Rated 4.8",
    time: "19 mins",
    rating: "4.8",
    specialty: "Artisanal Desserts & Warm Bakes",
    area: "Banjara Hills",
    category: "Dessert",
    image: kunafaImg,
    menu: [
      { id: "m13", item: "Pistachio Rose Kunafa Tart", price: 229 },
      { id: "m14", item: "Molten Hazelnut Lava Cake", price: 189 },
      { id: "m15", item: "Saffron Rasmalai Tres Leches", price: 219 },
    ],
  },
];

function Restaurants({ cartItems, onAddToCart }) {
  const [selectedCraving, setSelectedCraving] = useState("All");
  const [activeKitchen, setActiveKitchen] = useState(null);

  const visibleKitchens =
    selectedCraving === "All"
      ? kitchensData
      : kitchensData.filter((k) => k.category === selectedCraving);

  const getItemQty = (foodId) => {
    const found = cartItems.find((item) => item.id === foodId);
    return found ? found.qty : 0;
  };

  return (
    <section id="restaurants" className="restaurants-section">
      <div className="restaurants-header">
        <span className="section-tag">CURATED FOR HYDERABAD</span>
        <h2>Pick your craving, we’ll handle the heat.</h2>
      </div>

      {/* Craving Filter Pills */}
      <div className="craving-pills">
        {cravings.map((item) => (
          <button
            key={item.value}
            className={`craving-pill ${
              selectedCraving === item.value ? "active" : ""
            }`}
            onClick={() => {
              setSelectedCraving(item.value);
              setActiveKitchen(null);
            }}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Kitchen Cards Grid */}
      {/* Kitchen Cards Grid */}
<div className="kitchens-grid">
  {visibleKitchens.map((kitchen) => (
    <div
      key={kitchen.id}
      className="kitchen-card"
      onClick={() => setActiveKitchen(kitchen)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActiveKitchen(kitchen);
        }
      }}
    >
      <div className="kitchen-img-wrap">
        <img src={kitchen.image} alt={kitchen.name} />
        <span className="kitchen-badge">{kitchen.badge}</span>
        <span className="kitchen-time">🕒 {kitchen.time}</span>
      </div>

      <div className="kitchen-body">
        <div className="kitchen-top-row">
          <h3>{kitchen.name}</h3>
          <span className="kitchen-rating">★ {kitchen.rating}</span>
        </div>

        <p className="kitchen-specialty">{kitchen.specialty}</p>

        <div className="kitchen-footer">
          <span className="kitchen-area">📍 {kitchen.area}</span>
          <button
            type="button"
            className="view-menu-btn"
            onClick={(e) => {
              e.stopPropagation();
              setActiveKitchen(kitchen);
            }}
          >
            View Menu →
          </button>
        </div>
      </div>
    </div>
  ))}
</div>

      {/* Live Menu Drawer when a Kitchen is Selected */}
      {/* Instant On-Screen Overlay Menu */}
      {activeKitchen && (
        <div
          className="menu-fullscreen-overlay"
          onClick={() => setActiveKitchen(null)}
        >
          <div
            className="menu-modal-window"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar with Close Pill on Top Right */}
            <div className="menu-fullscreen-topbar">
              <div className="menu-topbar-info">
                <span className="menu-box-sub">
                  LIVE KITCHEN MENU • {activeKitchen.area.toUpperCase()} • 🕒 {activeKitchen.time}
                </span>
                <h2>{activeKitchen.name}</h2>
              </div>

              <button
                type="button"
                className="close-menu-pill"
                onClick={() => setActiveKitchen(null)}
              >
                ✕ Close
              </button>
            </div>

            {/* Menu Dishes List */}
            <div className="menu-fullscreen-content">
              <div className="menu-items-list">
                {activeKitchen.menu.map((food) => {
                  const qty = getItemQty(food.id);
                  return (
                    <div key={food.id} className="menu-item-card">
                      <div className="menu-item-details">
                        <h4>{food.item}</h4>
                        {food.desc && <p className="menu-item-desc">{food.desc}</p>}
                        <span className="menu-item-price">₹{food.price}</span>
                      </div>

                      <div className="menu-item-media">
                        {food.image && (
                          <img
                            src={food.image}
                            alt={food.item}
                            className="dish-thumb"
                          />
                        )}
                        <button
                          type="button"
                          className={`add-dish-btn ${qty > 0 ? "added" : ""}`}
                          onClick={() => onAddToCart(food, activeKitchen.name)}
                        >
                          {qty > 0 ? `✓ Added (${qty})` : "+ Add"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Restaurants;
