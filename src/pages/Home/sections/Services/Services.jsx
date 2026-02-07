import React from "react";
import Button from "../../../../components/ui/Button/Button";
import { servicesData } from "../../../../data/services";
import "./Services.css";

const Services = () => {
  return (
    <section className="services">
      <div className="services__container">
        <div className="services__left">
          <div className="services__badge">{servicesData.badge}</div>
          <h2 className="services__headline">{servicesData.headline}</h2>
          <p className="services__description">{servicesData.description}</p>

          <div className="services__callout">
            <p className="services__callout-text">{servicesData.callout}</p>
            <Button
              text={servicesData.ctaButton.text}
              variant="primary"
              link={servicesData.ctaButton.link}
            />
          </div>
        </div>

        <div className="services__right">
          <div className="services__grid">
            {servicesData.services.map((service, index) => (
              <a href={service.link} key={index} className="service-card">
                <div className="service-card__icon">{service.icon}</div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__description">
                  {service.description}
                </p>
                <span className="service-card__arrow">Get Started →</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
