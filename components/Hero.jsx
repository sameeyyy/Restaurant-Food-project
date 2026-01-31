import { useState, useEffect } from "react";
import food1 from "../assets/food 1.avif";
import food2 from "../assets/food 2.avif";
import food3 from "../assets/food 3.avif";
import food4 from "../assets/food 4.jpg";
import food5 from "../assets/food 5.avif";
import "../Styling/hero.css";

import HeroSkeleton from "./Skeleton/HeroSkeleton";

function Hero() {
  const images = [food1, food2, food3, food4, food5];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [next, setNext] = useState(1);
  const [sliding, setSliding] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      const interval = setInterval(() => {
        setSliding(true);
        setTimeout(() => {
          setCurrentIndex(next % images.length);
          setNext((next + 1) % images.length);
          setSliding(false);
        }, 1000);
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [next, loading]);

  if (loading) {
    return <HeroSkeleton />;
  }

  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Delicious Eats</h1>
        <p>Fresh, Hot & Tasty Meals Delivered Fast!</p>
        <button>Love At First Bite 🍕!</button>
      </div>

      <div className="slider">
        <img
          key={currentIndex}
          src={images[currentIndex]}
          alt="Delicious Food"
          className={`slide current ${sliding ? "slide-out" : ""}`}
        />
        <img
          src={images[next]}
          className={`slide next ${sliding ? "slide-in" : ""}`}
          alt=""
        />
      </div>
    </section>
  );
}

export default Hero;
