import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { navigationData } from "../../../data/navigation";
import Button from "../../ui/Button/Button";
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
    setMobileServicesOpen(false);
  }, [location]);

  const handleSubmenuClick = (path) => {
    const hash = path.split("#")[1];

    // If already on services page, just scroll
    if (location.pathname === "/services") {
      const element = document.getElementById(hash);
      if (element) {
        const elementTop = element.offsetTop;
        const navbarHeight = 90;
        window.scrollTo({
          top: elementTop - navbarHeight,
          behavior: "smooth",
        });
      }
    } else {
      // Navigate to services first
      navigate("/services");

      // Wait for page to load, then scroll
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          const elementTop = element.offsetTop;
          const navbarHeight = 90;
          window.scrollTo({
            top: elementTop - navbarHeight,
            behavior: "smooth",
          });
        }
      }, 400);
    }

    setDropdownOpen(false);
    setMenuOpen(false);
    setMobileServicesOpen(false);
  };

  const handleHashLink = (path) => {
    if (path.startsWith("/#")) {
      navigate("/");
      setTimeout(() => {
        const element = document.querySelector(path.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__container">
        <Link to="/" className="navbar__logo">
          {navigationData.logo}
        </Link>

        <div className={`navbar__menu ${menuOpen ? "navbar__menu--open" : ""}`}>
          {navigationData.links.map((link, index) => {
            // Services with dropdown
            if (link.hasDropdown) {
              return (
                <div
                  key={index}
                  className="navbar__dropdown-wrapper"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  {/* Desktop Dropdown Trigger */}
                  <Link
                    to={link.path}
                    className="navbar__link navbar__link--dropdown"
                  >
                    {link.text}
                    <ChevronDown size={16} className="navbar__chevron" />
                  </Link>

                  {/* Desktop Dropdown Menu */}
                  <div
                    className={`navbar__dropdown ${dropdownOpen ? "navbar__dropdown--open" : ""}`}
                  >
                    {link.submenu.map((item, subIndex) => (
                      <button
                        key={subIndex}
                        className="navbar__dropdown-item"
                        onClick={() => handleSubmenuClick(item.path)}
                      >
                        <span className="navbar__dropdown-icon">
                          {item.icon}
                        </span>
                        <span className="navbar__dropdown-text">
                          {item.text}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Mobile Accordion */}
                  <div className="navbar__mobile-accordion">
                    <button
                      className="navbar__mobile-trigger"
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    >
                      {link.text}
                      <ChevronDown
                        size={16}
                        className={`navbar__mobile-chevron ${mobileServicesOpen ? "navbar__mobile-chevron--open" : ""}`}
                      />
                    </button>

                    <div
                      className={`navbar__mobile-submenu ${mobileServicesOpen ? "navbar__mobile-submenu--open" : ""}`}
                    >
                      {link.submenu.map((item, subIndex) => (
                        <button
                          key={subIndex}
                          className="navbar__mobile-submenu-item"
                          onClick={() => handleSubmenuClick(item.path)}
                        >
                          <span className="navbar__dropdown-icon">
                            {item.icon}
                          </span>
                          <span className="navbar__dropdown-text">
                            {item.text}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            // Regular hash links
            if (link.path.startsWith("/#")) {
              return (
                <button
                  key={index}
                  className="navbar__link"
                  onClick={() => handleHashLink(link.path)}
                >
                  {link.text}
                </button>
              );
            }

            // Regular route links
            return (
              <Link
                key={index}
                to={link.path}
                className="navbar__link"
                onClick={() => setMenuOpen(false)}
              >
                {link.text}
              </Link>
            );
          })}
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
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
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
