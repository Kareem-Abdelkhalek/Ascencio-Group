import React, { useState } from "react";
import Button from "../../../../components/ui/Button/Button";
import { testimonialsData } from "../../../../data/testimonials";
import "./Testimonials.css";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 3;

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + itemsPerView >= testimonialsData.testimonials.length
        ? 0
        : prev + 1,
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0
        ? testimonialsData.testimonials.length - itemsPerView
        : prev - 1,
    );
  };

  const visibleTestimonials = testimonialsData.testimonials.slice(
    currentIndex,
    currentIndex + itemsPerView,
  );

  return (
    <section className="testimonials">
      <div className="testimonials__container">
        <div className="testimonials__header">
          <div className="testimonials__header-left">
            <div className="testimonials__badge">{testimonialsData.badge}</div>
            <h2 className="testimonials__headline">
              {testimonialsData.headline}
            </h2>
            <p className="testimonials__description">
              {testimonialsData.description}
            </p>
          </div>
          <div className="testimonials__header-right">
            <Button
              text={testimonialsData.ctaButton.text}
              variant="primary"
              link={testimonialsData.ctaButton.link}
            />
          </div>
        </div>

        <div className="testimonials__slider">
          <div className="testimonials__grid">
            {visibleTestimonials.map((testimonial, index) => (
              <div key={currentIndex + index} className="testimonial-card">
                <div className="testimonial-card__stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <p className="testimonial-card__text">{testimonial.text}</p>
                <div className="testimonial-card__author">
                  <img src={testimonial.avatar} alt={testimonial.name} />
                  <div>
                    <div className="testimonial-card__name">
                      {testimonial.name}
                    </div>
                    <div className="testimonial-card__position">
                      {testimonial.position}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="testimonials__controls">
            <button onClick={prevSlide} className="testimonials__arrow">
              ←
            </button>
            <button onClick={nextSlide} className="testimonials__arrow">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
