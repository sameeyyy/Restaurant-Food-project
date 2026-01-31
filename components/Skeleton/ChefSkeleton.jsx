import "./skeleton styling/chefSkeleton.css";

function ChefSpecialSkeleton() {
  return (
    <div className="container">
      <div className="dishes-container">
        <div className="skeleton skeleton-search"></div>

        <div className="row">
          {Array.from({ length: 9 }).map((_, index) => (
            <div className="col-md-4" key={index}>
              <div className="dish-card skeleton-card">
                <div className="skeleton skeleton-img"></div>
                <div className="skeleton skeleton-title"></div>
                <div className="skeleton skeleton-category"></div>
                <div className="skeleton skeleton-price"></div>
                <div className="btn-div">
                  <div className="skeleton skeleton-btn"></div>
                  <div className="skeleton skeleton-btn"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ChefSpecialSkeleton;
