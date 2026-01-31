import "./skeleton styling/heroSkeleton.css";
function HeroSkeleton() {
  return (
    <section className="hero skeleton-hero">
      <div className="hero-text">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-text"></div>
        <div className="skeleton skeleton-btn"></div>
      </div>

      <div className="slider">
        <div className="skeleton skeleton-image"></div>
      </div>
    </section>
  );
}

export default HeroSkeleton;
