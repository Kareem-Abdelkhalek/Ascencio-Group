import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "../../../../components/ui/Button/Button";
import { statsData } from "../../../../data/stats";
import "./Stats.css";

gsap.registerPlugin(ScrollTrigger);

const Stats = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context((self) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      // 1. Reveal Image (ClipPath)
      tl.fromTo(
        ".stats__image",
        { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)", opacity: 0 },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          opacity: 1,
          duration: 1.5,
          ease: "power2.inOut",
        },
      );

      // 2. Stagger Content (Badge, Headline, Descriptions, Button)
      tl.from(
        ".animate-text",
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=1",
      ); // Starts while image is revealing

      // 3. Counter Animation (The GSAP Way)
      // Targets elements with the .stat-number class
      self.selector(".stat-number").forEach((el) => {
        const targetValue = parseInt(el.getAttribute("data-target"));
        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            innerText: targetValue,
            duration: 2,
            snap: { innerText: 1 }, // Ensures whole numbers
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="stats" ref={sectionRef}>
      <div className="stats__container">
        <div className="stats__left">
          <div className="stats__image">
            <img src={statsData.image} alt="Our Process" />
          </div>
        </div>

        <div className="stats__right">
          <div className="stats__badge animate-text">{statsData.badge}</div>
          <h2 className="stats__headline animate-text">{statsData.headline}</h2>
          <p className="stats__description animate-text">
            {statsData.description}
          </p>
          <p className="stats__description animate-text">
            {statsData.description2}
          </p>

          <div className="stats__grid">
            {statsData.stats.map((stat, index) => (
              <div key={index} className="stat-circle animate-text">
                <div className="stat-circle__number">
                  <span className="stat-number" data-target={stat.number}>
                    0
                  </span>
                  {stat.suffix}
                </div>
                <div className="stat-circle__label">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="stats__button-wrapper animate-text">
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
