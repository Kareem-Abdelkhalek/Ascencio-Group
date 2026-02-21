import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { footerData } from "../../../data/footer";
import "./Footer.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Top Section */}
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">{footerData.logo}</div>
            <p className="footer__tagline">{footerData.tagline}</p>

            <div className="footer__social">
              {footerData.social.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="footer__social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {footerData.sections.map((section, index) => (
            <div key={index} className="footer__section">
              <h3 className="footer__section-title">{section.title}</h3>
              <ul className="footer__links">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    {link.path.startsWith("/") ? (
                      <Link to={link.path} className="footer__link">
                        {link.icon && (
                          <span className="footer__link-icon">{link.icon}</span>
                        )}
                        {link.text}
                      </Link>
                    ) : (
                      <a
                        href={link.path}
                        className="footer__link"
                        target={
                          link.path.startsWith("mailto:") ||
                          link.path.startsWith("tel:")
                            ? "_self"
                            : "_blank"
                        }
                        rel={
                          link.path.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                      >
                        {link.icon && (
                          <span className="footer__link-icon">{link.icon}</span>
                        )}
                        {link.text}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="footer__bottom">
          <p className="footer__copyright">{footerData.copyright}</p>
          <div className="footer__legal">
            {footerData.legal.map((item, index) => (
              <Link key={index} to={item.path} className="footer__legal-link">
                {item.text}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        className="footer__scroll-top"
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} strokeWidth={2} />
      </button>
    </footer>
  );
};

export default Footer;
