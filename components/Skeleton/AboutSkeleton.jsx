import "./skeleton styling/aboutSkeleton.css";

function AboutSkeleton() {
  return (
    <div className="about-container">
      <div className="about-hero">
        <div className="skeleton skeleton-hero-title"></div>
        <div className="skeleton skeleton-hero-subtitle"></div>
      </div>

      <div className="about-content">
        <div className="skeleton skeleton-section-title"></div>
        <div className="skeleton skeleton-paragraph"></div>
        <div className="skeleton skeleton-paragraph"></div>

        <div className="skeleton skeleton-section-title"></div>
        <div className="skeleton skeleton-paragraph"></div>

        <div className="skeleton skeleton-section-title"></div>
        <ul>
          <li className="skeleton skeleton-list-item"></li>
          <li className="skeleton skeleton-list-item"></li>
          <li className="skeleton skeleton-list-item"></li>
          <li className="skeleton skeleton-list-item"></li>
        </ul>
      </div>
    </div>
  );
}

export default AboutSkeleton;
