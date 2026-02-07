import React from "react";
import { processData } from "../../../../data/process";
import "./Process.css";

const Process = () => {
  return (
    <section className="process">
      <div className="process__container">
        <div className="process__left">
          <div className="process__icon">{processData.icon}</div>
          <h2 className="process__headline">{processData.headline}</h2>
          <p className="process__description">{processData.description}</p>

          <div className="process__features">
            {processData.features.map((feature, index) => (
              <div key={index} className="process-feature">
                <div className="process-feature__icon">{feature.icon}</div>
                <div className="process-feature__content">
                  <h3 className="process-feature__title">{feature.title}</h3>
                  <p className="process-feature__description">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="process__right">
          <div className="process__image">
            <img src={processData.image} alt="Our Process" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
