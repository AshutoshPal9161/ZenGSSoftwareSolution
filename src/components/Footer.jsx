import React from 'react'
import { Link } from 'react-router';

import "./Footer.css"

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h2>ZenGs Software Solution</h2>
          <p>Innovate. Develop. Grow.</p>
          <p>
            Building modern digital solutions
            for tomorrow's businesses.
          </p>
        </div>

        <div>
          <h3>Company</h3>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/products">Products</Link>
          <Link to="/industries">Industries</Link>
          <Link to="/careers">Careers</Link>
        </div>

        <div>
          <h3>Contact</h3>
          <Link to="/contact">Contact Us</Link>
          <a href="mailto:hello@zengssoftware.com">
            hello@zengssoftware.com
          </a>
        </div>
      </div>

      <div className="copyright">
        © {new Date().getFullYear()} ZenGs Software Solution.
        All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;