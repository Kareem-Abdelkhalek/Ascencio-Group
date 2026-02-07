import React from "react";
import Button from "../../../../components/ui/Button/Button";
import { whyData } from "../../../../data/why";
import "./Why.css";

const Why = () => {
  return (
    <section className="why">
      <div className="why__container">
        <div className="why__left">
          <div className="why__badge">{whyData.badge}</div>
          <h2 className="why__headline">{whyData.headline}</h2>
          <p className="why__description">{whyData.description}</p>

          <div className="why__stats">
            {whyData.stats.map((stat, index) => (
              <div key={index} className="why-stat">
                <div className="why-stat__number">
                  {stat.number}
                  {stat.suffix}
                </div>
                <div className="why-stat__label">{stat.label}</div>
                {stat.sublabel && (
                  <div className="why-stat__sublabel">{stat.sublabel}</div>
                )}
              </div>
            ))}
          </div>

          <Button
            text={whyData.ctaButton.text}
            variant="primary"
            link={whyData.ctaButton.link}
          />
        </div>

        <div className="why__right">
          <div className="why__image">
            <img src={whyData.image} alt="Why Choose Us" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Why;
