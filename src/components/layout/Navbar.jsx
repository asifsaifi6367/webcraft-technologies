
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

import Button from "../common/Button";
import "./Navbar.css";

const navigationLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "What We've Built", path: "/projects" },
  { name: "Pricing", path: "/pricing" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // Scroll to top when clicking the current page link
  const handleNavigation = (path) => {
    closeMenu();

    if (window.location.pathname === path) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="site-header">
      <div className="container">
        <nav className="navbar" aria-label="Main navigation">

          {/* WEBCRAFT TECHNOLOGIES BRAND */}
          <NavLink
            to="/"
            className="navbar-brand"
            onClick={() => handleNavigation("/")}
          >
            {/* WC LOGO ICON */}
            <div className="brand-symbol">
              <img
                src="/webcraft-logo.png"
                alt="WebCraft Technologies Logo"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </div>

            {/* GOLD DIVIDER */}
            <span className="brand-divider"></span>

            {/* BRAND NAME AND TAGLINE */}
            <div className="brand-content">
              <span className="brand-name">
                WebCraft
                <span className="brand-name-accent">Technologies</span>
              </span>

              <span className="brand-tagline">
                DIGITAL SOLUTIONS <span>&</span> TECHNOLOGY
              </span>
            </div>
          </NavLink>

          {/* DESKTOP NAVIGATION */}
          <div className={`navbar-menu ${menuOpen ? "active" : ""}`}>
            <ul className="navbar-links">
              {navigationLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.path === "/"}
                    className={({ isActive }) =>
                      `navbar-link ${isActive ? "active" : ""}`
                    }
                    onClick={() => handleNavigation(link.path)}
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="navbar-actions">
              <Button
                variant="primary"
                href="/contact"
                onClick={closeMenu}
              >
                Get Started
                <ArrowUpRight size={17} />
              </Button>
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="navbar-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </nav>
      </div>
    </header>
  );
};

export default Navbar;
