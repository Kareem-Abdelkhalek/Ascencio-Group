import React from "react";
import { impactData } from "../../../../data/impact";
import "./Impact.css";

const Impact = () => {
  return (
    <section className="impact">
      <div className="impact__container">
        <div className="impact__left">
          <div className="impact__icon">{impactData.icon}</div>
          <h2 className="impact__headline">{impactData.headline}</h2>
          <p className="impact__description">{impactData.description}</p>

          <div className="impact__achievements">
            {impactData.achievements.map((achievement, index) => (
              <div key={index} className="impact-achievement">
                <div className="impact-achievement__check">✓</div>
                <div className="impact-achievement__text">
                  {achievement.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="impact__right">
          <div className="impact__image">
            <img src={impactData.image} alt="Our Impact" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;
