import React from "react";
import "./LogoTicker.css";

const LogoTicker = ({ logos }) => {
  return (
    <div className="logo-ticker">
      <div className="logo-ticker__track">
        {logos.map((logo, index) => (
          <div key={index} className="logo-ticker__item">
            <img src={logo.logo} alt={logo.name} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoTicker;
