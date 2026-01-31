import "./skeleton styling/navbarSkeleton.css";

function NavbarSkeleton() {
  return (
    <nav className="navBar skeleton-navbar">
      <div className="logo-container">
        <div className="skeleton skeleton-logo"></div>
      </div>

      <ul className="menu-items">
        <li className="skeleton skeleton-link"></li>
        <li className="skeleton skeleton-link"></li>
        <li className="skeleton skeleton-link"></li>
        <li className="skeleton skeleton-link"></li>
      </ul>
    </nav>
  );
}

export default NavbarSkeleton;
