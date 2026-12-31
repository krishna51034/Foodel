import React from "react";
import "./Services.css";

const serviceList = [
  {
    icon: "⚡",
    title: "Express Doorstep Delivery",
    desc: "Hot meals dispatched within minutes of preparation using insulated thermal bags.",
  },
  {
    icon: "🌙",
    title: "Late-Night Cravings",
    desc: "Selected partner kitchens stay fired up until 3:00 AM for midnight hunger pangs.",
  },
  {
    icon: "🍱",
    title: "Corporate & Party Combos",
    desc: "Curated group meal boxes and bulk biryani handis delivered right on schedule.",
  },
  {
    icon: "🛡️",
    title: "100% Hygiene Verified",
    desc: "Every kitchen passes strict daily temperature and tamper-evident packaging checks.",
  },
];

function Services() {
  return (
    <section id="services" className="services-section">
      <div className="services-header">
        <span className="section-tag">WHY QUICK PLATE</span>
        <h2>More Than Just Food Delivery</h2>
      </div>

      <div className="services-grid">
        {serviceList.map((srv, index) => (
          <div key={index} className="service-card">
            <span className="service-icon">{srv.icon}</span>
            <h3>{srv.title}</h3>
            <p>{srv.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
