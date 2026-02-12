import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "../../../../components/ui/Button/Button";
import LogoTicker from "../../../../components/ui/LogoTicker/LogoTicker";
import { heroData } from "../../../../data/hero";
import { useScrollAnimation } from "../../../../hooks/useScrollAnimation";
import "./Hero.css";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useScrollAnimation();

  // Refs for stagger animation
  const badgeRef = useRef(null);
  const headlineRef = useRef(null);
  const subheadlineRef = useRef(null);
  const buttonsRef = useRef(null);
  const backgroundRef = useRef(null);

  // Stagger Children Animation
  useEffect(() => {
    const childrenRefs = [
      badgeRef.current,
      headlineRef.current,
      subheadlineRef.current,
      buttonsRef.current,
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
          start: "top 80%",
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

  // Background Fade Out on Scroll - FASTER
  useEffect(() => {
    if (!backgroundRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(backgroundRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "50% top", // Changed from "bottom top" - fades out at 50% instead of 100%
          scrub: 0.5, // Changed from 1 - more responsive scrubbing
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={sectionRef}>
      <div className="hero__background" ref={backgroundRef}>
        <img src={heroData.backgroundImage} alt="Hero Background" />
      </div>

      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__badge" ref={badgeRef}>
            {heroData.badge}
          </div>

          <h1 className="hero__headline" ref={headlineRef}>
            {heroData.headline}
          </h1>

          <p className="hero__subheadline" ref={subheadlineRef}>
            {heroData.subheadline}
          </p>

          <div className="hero__buttons" ref={buttonsRef}>
            {heroData.buttons.map((button, index) => (
              <Button
                key={index}
                text={button.text}
                variant={button.variant}
                link={button.link}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
