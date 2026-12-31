import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h2>
            Quick <span>plate</span>
          </h2>
          <p>
            Hot, freshly prepared meals from Hyderabad's favorite kitchens
            delivered straight to your door.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#restaurants">Restaurants</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Services</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>📍 Madhapur, Hyderabad, Telangana</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ support@quickplate.in</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Quick plate. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
