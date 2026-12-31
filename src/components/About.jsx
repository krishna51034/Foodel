import React from "react";
import "./About.css";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-text">
          <span className="section-tag">OUR STORY</span>
          <h2>Crafted for Cravings, Built for Speed.</h2>
          <p>
            Quick plate was born out of a simple belief: great food shouldn't
            lose its warmth or flavor in transit. We partner exclusively with
            hygiene-certified local cloud kitchens and neighborhood favorites across
            Hyderabad.
          </p>
          <p>
            From slow-cooked dum biryanis to midnight smash burgers, every dish is
            sealed fresh the moment it leaves the flame.
          </p>
        </div>

        <div className="about-stats">
          <div className="stat-box">
            <h3>50+</h3>
            <p>Partner Kitchens</p>
          </div>
          <div className="stat-box">
            <h3>25 Min</h3>
            <p>Avg. Delivery Time</p>
          </div>
          <div className="stat-box">
            <h3>4.8 ★</h3>
            <p>Customer Rating</p>
          </div>
          <div className="stat-box">
            <h3>100%</h3>
            <p>Tamper-Proof Seals</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
