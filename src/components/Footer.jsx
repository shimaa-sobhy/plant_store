import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaEnvelope, FaPaperPlane } from "react-icons/fa";
import { GiCactus } from "react-icons/gi";
import "../styles/footer.css";

const Footer = () => {
  return (
    <footer>
      <div className="footer-container">

        {/* شعار وأيقونة النبات */}
        <div className="footer-logo">
          <div className="footer-logo-header">
            <GiCactus className="cactus-icon" />
            <h2>صبار</h2>
          </div>
          <p className="footer-description">
            Everything House Plants — Your destination for the greenest and healthiest plants delivered directly to your home.
          </p>
        </div>

        {/* روابط الموقع */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/shop">Shop</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* تواصل اجتماعي */}
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="footer-social-icons">
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>

        {/* اشتراك في النشرة البريدية */}
        <div className="footer-subscribe">
          <h4>Subscribe to our newsletter</h4>
          <form>
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="subscribe-input"
            />
            <button type="submit" className="subscribe-button">
              Subscribe <FaPaperPlane className="send-icon" />
            </button>
          </form>
        </div>

      </div>

      <hr className="footer-hr" />
      <p className="footer-copy">© 2023 صبار. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
