import "../Styling/about.css";
import { useState, useEffect } from "react";
import AboutSkeleton from "./Skeleton/AboutSkeleton";

function About() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  if (loading) return <AboutSkeleton />;
  return (
    <div className="about-container">
      <div className="about-hero">
        <h1>About Our Restaurant</h1>
        <p>Serving happiness on every plate 🍽️</p>
      </div>

      <div className="about-content">
        <h2>Who We Are</h2>
        <p>
          Welcome to <strong>Foodie Hub</strong>, where taste meets quality. We
          are passionate about serving fresh, delicious, and hygienic food made
          with love. Our chefs carefully prepare every dish using high-quality
          ingredients to give you the best dining experience.
        </p>

        <h2>Our Mission</h2>
        <p>
          Our mission is to provide flavorful food at affordable prices while
          maintaining excellent service and a cozy atmosphere for our customers.
        </p>

        <h2>Why Choose Us?</h2>
        <ul>
          <li>🍔 Fresh & quality ingredients</li>
          <li>👨‍🍳 Experienced chefs</li>
          <li>🚀 Fast service</li>
          <li>💯 Customer satisfaction</li>
        </ul>
      </div>
    </div>
  );
}

export default About;
