import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "../../../../components/ui/Button/Button";
import { servicesData } from "../../../../data/services";
import "./Services.css";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef(null);
  const badgeRef = useRef(null);
  const headlineRef = useRef(null);
  const descriptionRef = useRef(null);
  const calloutRef = useRef(null);
  const gridRef = useRef(null);
  const navigate = useNavigate();

  // Section Fade In
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set(sectionRef.current, {
        opacity: 0,
        y: 80,
      });

      gsap.to(sectionRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none none",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  // Stagger Children Animation
  useEffect(() => {
    const childrenRefs = [
      badgeRef.current,
      headlineRef.current,
      descriptionRef.current,
      calloutRef.current,
      gridRef.current,
    ].filter(Boolean);

    if (childrenRefs.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.set(childrenRefs, {
        opacity: 0,
        y: 40,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: badgeRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
          once: true,
        },
      });

      childrenRefs.forEach((ref, index) => {
        tl.to(
          ref,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          index === 0 ? 0 : "-=0.4",
        );
      });
    });

    return () => ctx.revert();
  }, []);

  // Handle service card click
  const handleServiceClick = (e, link) => {
    e.preventDefault();
    const hash = link.split("#")[1];

    navigate("/services");

    setTimeout(() => {
      const element = document.getElementById(hash);
      if (element) {
        const elementTop = element.offsetTop;
        const navbarHeight = 90;
        window.scrollTo({
          top: elementTop - navbarHeight,
          behavior: "smooth",
        });
      }
    }, 400);
  };

  return (
    <section className="services" id="services" ref={sectionRef}>
      <div className="services__container">
        <div className="services__left">
          <div className="services__badge" ref={badgeRef}>
            {servicesData.badge}
          </div>
          <h2 className="services__headline" ref={headlineRef}>
            {servicesData.headline}
          </h2>
          <p className="services__description" ref={descriptionRef}>
            {servicesData.description}
          </p>

          <div className="services__callout" ref={calloutRef}>
            <p className="services__callout-text">{servicesData.callout}</p>
            <Button
              text={servicesData.ctaButton.text}
              variant="primary"
              link={servicesData.ctaButton.link}
            />
          </div>
        </div>

        <div className="services__right">
          <div className="services__grid" ref={gridRef}>
            {servicesData.services.map((service, index) => (
              <a
                href={service.link}
                key={index}
                className="service-card"
                onClick={(e) => handleServiceClick(e, service.link)}
              >
                <div className="service-card__icon">{service.icon}</div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__description">
                  {service.description}
                </p>
                <span className="service-card__arrow">Learn More →</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
