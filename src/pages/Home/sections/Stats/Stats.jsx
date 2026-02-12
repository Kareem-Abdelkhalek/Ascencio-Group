import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "../../../../components/ui/Button/Button";
import { statsData } from "../../../../data/stats";
import { useScrollAnimation } from "../../../../hooks/useScrollAnimation";
import "./Stats.css";

gsap.registerPlugin(ScrollTrigger);

const Stats = () => {
  const [counts, setCounts] = useState(statsData.stats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);

  // Refs
  const statsRef = useRef(null);
  const imageRef = useRef(null);
  const badgeRef = useRef(null);
  const headlineRef = useRef(null);
  const description1Ref = useRef(null);
  const description2Ref = useRef(null);
  const gridRef = useRef(null);
  const buttonRef = useRef(null);

  // Use scroll animation hook for section
  const sectionRef = useScrollAnimation();

  // Counter animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { threshold: 0.3 },
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  // GSAP Image animation - fades in from top to bottom
  useEffect(() => {
    if (!imageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set(imageRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        opacity: 0,
      });

      gsap.to(imageRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        opacity: 1,
        duration: 2.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  // GSAP Stagger Children animation - Right side content
  useEffect(() => {
    const childrenRefs = [
      badgeRef.current,
      headlineRef.current,
      description1Ref.current,
      description2Ref.current,
      gridRef.current,
      buttonRef.current,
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

  const animateCounters = () => {
    statsData.stats.forEach((stat, index) => {
      let start = 0;
      const end = stat.number;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCounts((prev) => {
            const newCounts = [...prev];
            newCounts[index] = end;
            return newCounts;
          });
          clearInterval(timer);
        } else {
          setCounts((prev) => {
            const newCounts = [...prev];
            newCounts[index] = Math.floor(start);
            return newCounts;
          });
        }
      }, 16);
    });
  };

  return (
    <section
      className="stats"
      ref={(el) => {
        statsRef.current = el;
        sectionRef.current = el;
      }}
    >
      <div className="stats__container">
        <div className="stats__left">
          <div className="stats__image" ref={imageRef}>
            <img src={statsData.image} alt="Our Process" />
          </div>
        </div>

        <div className="stats__right">
          <div className="stats__badge" ref={badgeRef}>
            {statsData.badge}
          </div>
          <h2 className="stats__headline" ref={headlineRef}>
            {statsData.headline}
          </h2>
          <p className="stats__description" ref={description1Ref}>
            {statsData.description}
          </p>
          <p className="stats__description" ref={description2Ref}>
            {statsData.description2}
          </p>

          <div className="stats__grid" ref={gridRef}>
            {statsData.stats.map((stat, index) => (
              <div key={index} className="stat-circle">
                <div className="stat-circle__number">
                  {counts[index]}
                  {stat.suffix}
                </div>
                <div className="stat-circle__label">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="stats__button-wrapper" ref={buttonRef}>
            <Button
              text={statsData.ctaButton.text}
              variant="primary"
              link={statsData.ctaButton.link}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
