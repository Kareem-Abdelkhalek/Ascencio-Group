import React, { useState } from "react";
import { ctaFormData } from "../../../../data/ctaForm";
import "./CTAForm.css";

const CTAForm = () => {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add form submission logic here
  };

  return (
    <section className="cta-form">
      <div className="cta-form__container">
        <h2 className="cta-form__headline">{ctaFormData.headline}</h2>

        <form className="cta-form__form" onSubmit={handleSubmit}>
          <div className="cta-form__grid">
            {ctaFormData.fields.map((field, index) => (
              <div
                key={index}
                className={`cta-form__field ${field.halfWidth ? "cta-form__field--half" : ""} ${field.fullWidth ? "cta-form__field--full" : ""}`}
              >
                <label className="cta-form__label">
                  {field.label}
                  {field.required && "*"}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    name={field.name}
                    placeholder={field.placeholder}
                    required={field.required}
                    onChange={handleChange}
                    className="cta-form__textarea"
                    rows="5"
                  />
                ) : (
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    required={field.required}
                    onChange={handleChange}
                    className="cta-form__input"
                  />
                )}
              </div>
            ))}
          </div>

          <button type="submit" className="cta-form__submit">
            {ctaFormData.submitButton.text}
          </button>
        </form>
      </div>
    </section>
  );
};

export default CTAForm;
