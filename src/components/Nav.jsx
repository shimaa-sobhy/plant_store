import React, { useState, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { GiCactus } from "react-icons/gi";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/navbar.css";

function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartItems } = useContext(CartContext);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="custom-navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <GiCactus className="cactus-icon" />
          <span className="brand-name">صبار</span>
        </Link>

        <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <li>
            <Link to="/" onClick={closeMenu} className={location.pathname === "/" ? "nav-link active" : "nav-link"}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/shop" onClick={closeMenu} className={location.pathname === "/shop" ? "nav-link active" : "nav-link"}>
              Shop
            </Link>
          </li>
          <li>
            <Link to="/about" onClick={closeMenu} className={location.pathname === "/about" ? "nav-link active" : "nav-link"}>
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" onClick={closeMenu} className={location.pathname === "/contact" ? "nav-link active" : "nav-link"}>
              Contact
            </Link>
          </li>
          <li className="position-relative">
            <Link to="/cart" onClick={closeMenu} className={location.pathname === "/cart" ? "nav-link active cart-link" : "nav-link cart-link"}>
              <FaShoppingCart className="cart-icon" /> Cart
              {cartItems.length > 0 && <span className="cart-count-badge">{cartItems.length}</span>}
            </Link>
          </li>

          {/* روابط الـ Login / Register */}
          <li>
            <Link to="/login" onClick={closeMenu} className="nav-link login-btn">
              Login
            </Link>
          </li>
          
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
