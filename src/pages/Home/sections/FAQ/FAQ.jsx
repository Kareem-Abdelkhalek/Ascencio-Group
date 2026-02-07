import React, { useState } from "react";
import Button from "../../../../components/ui/Button/Button";
import { faqData } from "../../../../data/faq";
import "./FAQ.css";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq">
      <div className="faq__container">
        <div className="faq__header">
          <div className="faq__badge">{faqData.badge}</div>
          <h2 className="faq__headline">{faqData.headline}</h2>
          <p className="faq__description">{faqData.description}</p>
          <Button
            text={faqData.ctaButton.text}
            variant="primary"
            link={faqData.ctaButton.link}
          />
        </div>

        <div className="faq__questions">
          {faqData.questions.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? "faq-item--open" : ""}`}
            >
              <button
                className="faq-item__question"
                onClick={() => toggleQuestion(index)}
              >
                <span>{item.question}</span>
                <span className="faq-item__icon">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              <div className="faq-item__answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
