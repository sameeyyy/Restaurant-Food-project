import { Link } from "react-router-dom";
import { useEffect } from "react";
import foodies from "../assets/foodies.jpg";
import { useState } from "react";
import "../Styling/navBar.css";
import NavbarSkeleton from "./Skeleton/NavbarSkeleton";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);
  if (loading) {
    return <NavbarSkeleton />;
  }
  return (
    <div>
      <nav className="navBar">
        <div className="logo-container">
          <Link to="/">
            <img src={foodies} alt="Restaurant Logo" className="logo" />
          </Link>
        </div>
        <input type="checkbox" id="menu-toggle" class="menu-toggle" />
        <label for="menu-toggle" class="hamburger">
          <div></div>
          <div></div>
          <div></div>
        </label>
        <ul className="menu-items">
          <li>
            <Link to="/" className="home-about-link">
              Home
            </Link>
          </li>
          <li className="drop-down" onClick={() => setOpen(true)}>
            Menu
            {open && (
              <ul className="dropdown-menu">
                <li>
                  <Link to="/starters" className="dropdown-link">
                    Starters
                  </Link>
                </li>
                <li>
                  <Link to="/fast-foods" className="dropdown-link">
                    Fast Foods
                  </Link>
                </li>
                <li>
                  <Link to="/desserts" className="dropdown-link">
                    Desserts
                  </Link>
                </li>
                <li>
                  <Link to="/beverages" className="dropdown-link">
                    Beverages
                  </Link>
                </li>
                <li>
                  <Link to="/specials" className="dropdown-link">
                    Chef Specials
                  </Link>
                </li>
              </ul>
            )}
          </li>
          <li>
            <Link to="/about" className="home-about-link">
              About
            </Link>
          </li>
          <li>
            <Link to="/cart" className="home-about-link">
              Cart
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
