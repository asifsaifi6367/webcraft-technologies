import { Link } from "react-router-dom";
import Container from "../common/Container";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              WebCraft<span>.</span>
            </Link>

            <p className="footer-tagline">Digital Solutions & Technology</p>

            <p className="footer-description">
              Building thoughtful digital experiences and technology solutions
              that help businesses move forward.
            </p>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>

            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Home
            </Link>

            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/projects">What We've Built</Link>
          </div>

          <div className="footer-column">
            <h3>Get in Touch</h3>
            <Link to="/contact">Contact Us</Link>
            <Link to="/pricing">Pricing</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} WebCraft. All rights reserved.</p>

          <p>Digital Solutions & Technology</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
