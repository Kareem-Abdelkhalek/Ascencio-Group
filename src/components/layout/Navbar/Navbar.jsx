import React, { useState, useEffect } from "react";
import { navigationData } from "../../../data/navigation";
import Button from "../../ui/Button/Button";
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__container">
        <a href="/" className="navbar__logo">
          {navigationData.logo}
        </a>

        <div
          className={`navbar__menu ${mobileMenuOpen ? "navbar__menu--open" : ""}`}
        >
          {navigationData.links.map((link, index) => (
            <a key={index} href={link.path} className="navbar__link">
              {link.text}
            </a>
          ))}
        </div>

        <div className="navbar__cta">
          <Button
            text={navigationData.ctaButton.text}
            variant="primary"
            link={navigationData.ctaButton.path}
          />
        </div>

        <button
          className="navbar__toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
