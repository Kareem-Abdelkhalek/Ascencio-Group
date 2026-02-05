import React from "react";
import "./Button.css";

const Button = ({ text, variant = "primary", link, onClick }) => {
  return (
    <a href={link} className={`btn btn--${variant}`} onClick={onClick}>
      {text}
    </a>
  );
};

export default Button;
