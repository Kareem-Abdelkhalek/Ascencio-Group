import React from "react";
import Button from "../../../../components/ui/Button/Button";
import LogoTicker from "../../../../components/ui/LogoTicker/LogoTicker";
import { heroData } from "../../../../data/hero";
import { logosData } from "../../../../data/logos";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__background">
        <img src={heroData.backgroundImage} alt="Hero Background" />
      </div>

      <div className="hero__content">
        <div className="hero__badge">{heroData.badge}</div>

        <h1 className="hero__headline">{heroData.headline}</h1>

        <p className="hero__subheadline">{heroData.subheadline}</p>

        <div className="hero__buttons">
          {heroData.buttons.map((button, index) => (
            <Button
              key={index}
              text={button.text}
              variant={button.variant}
              link={button.link}
            />
          ))}
        </div>

        <LogoTicker logos={logosData} />
      </div>
    </section>
  );
};

export default Hero;
