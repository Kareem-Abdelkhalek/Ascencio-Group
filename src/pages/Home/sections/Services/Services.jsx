import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "../../../../components/ui/Button/Button";
import { servicesData } from "../../../../data/services";
import "./Services.css";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      // 1. Instant Reset (Prevents flashing)
      gsap.set(
        [".animate-left", ".services__image-container", ".service-card"],
        {
          opacity: 0,
          y: 20,
        },
      );

      // 2. The Animation Sequence
      // "sync" label ensures Left and Right sections start at the exact same moment
      tl.to(
        ".animate-left",
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
        },
        "sync",
      )

        .to(
          ".services__image-container",
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "sync",
        )

        .to(
          ".service-card",
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.06,
            ease: "power2.out",
          },
          "sync+=0.2",
        ); // Starts 0.2s after the sync trigger for a tight flow
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="services" ref={sectionRef}>
      <div className="services__container">
        {/* LEFT SIDE CONTENT */}
        <div className="services__left">
          <div className="services__badge animate-left">
            {servicesData.badge}
          </div>
          <h2 className="services__headline animate-left">
            {servicesData.headline}
          </h2>
          <p className="services__description animate-left">
            {servicesData.description}
          </p>

          <div className="services__callout animate-left">
            <p className="services__callout-text">{servicesData.callout}</p>
            <Button
              text={servicesData.ctaButton.text}
              variant="primary"
              link={servicesData.ctaButton.link}
            />
          </div>
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="services__right">
          {/* Main Image Container */}
          {servicesData.mainImage && (
            <div className="services__image-container">
              <img
                src={servicesData.mainImage}
                alt="Service Illustration"
                className="services__main-img"
              />
            </div>
          )}

          {/* Grid of Service Cards */}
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
