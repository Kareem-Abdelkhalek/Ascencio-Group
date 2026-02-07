import React from "react";
import { footerData } from "../../../data/footer";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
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
                    <a href={link.path} className="footer__link">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">{footerData.copyright}</p>
          <div className="footer__legal">
            {footerData.legal.map((item, index) => (
              <a key={index} href={item.path} className="footer__legal-link">
                {item.text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
