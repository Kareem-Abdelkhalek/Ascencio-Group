import React, { useState, useEffect, useRef } from "react";
import Button from "../../../../components/ui/Button/Button";
import { statsData } from "../../../../data/stats";
import "./Stats.css";

const Stats = () => {
  const [counts, setCounts] = useState(statsData.stats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef(null);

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
    <section className="stats" ref={statsRef}>
      <div className="stats__container">
        <div className="stats__left">
          <div className="stats__image">
            <img src={statsData.image} alt="Our Process" />
          </div>
        </div>

        <div className="stats__right">
          <div className="stats__badge">{statsData.badge}</div>
          <h2 className="stats__headline">{statsData.headline}</h2>
          <p className="stats__description">{statsData.description}</p>
          <p className="stats__description">{statsData.description2}</p>

          <div className="stats__grid">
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

          <div className="stats__button-wrapper">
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
