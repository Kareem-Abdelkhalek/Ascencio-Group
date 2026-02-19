import React, { useState } from "react";
import { Calendar, Clock, User } from "lucide-react";
import DateSelector from "./components/DateSelector";
import TimeSelector from "./components/TimeSelector";
import ContactForm from "./components/ContactForm";
import BookingConfirmation from "./components/BookingConfirmation";
import "./BookingFlow.css";

const BookingFlow = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    date: null,
    time: null,
    duration: 60, // Default to 60 minutes
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    clinicName: "",
    website: "",
    services: [],
    message: "",
  });

  const steps = [
    { number: 1, label: "Pick Date", icon: <Calendar size={20} /> },
    { number: 2, label: "Select Time", icon: <Clock size={20} /> },
    { number: 3, label: "Your Details", icon: <User size={20} /> },
  ];

  const handleDateSelect = (date) => {
    setBookingData({ ...bookingData, date });
    setCurrentStep(2);
  };

  const handleTimeSelect = (time, duration) => {
    setBookingData({ ...bookingData, time, duration });
    setCurrentStep(3);
  };

  const handleFormSubmit = (formData) => {
    setBookingData({ ...bookingData, ...formData });
    setCurrentStep(4);
    // Here we'll integrate Google Calendar API later
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  return (
    <section className="booking-flow">
      <div className="booking-flow__container">
        {/* Progress Steps */}
        {currentStep < 4 && (
          <div className="booking-flow__steps">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`booking-flow__step ${
                  currentStep === step.number
                    ? "booking-flow__step--active"
                    : ""
                } ${
                  currentStep > step.number
                    ? "booking-flow__step--completed"
                    : ""
                }`}
              >
                <div className="booking-flow__step-icon">{step.icon}</div>
                <div className="booking-flow__step-label">{step.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Step Content */}
        <div className="booking-flow__content">
          {currentStep === 1 && (
            <DateSelector onSelectDate={handleDateSelect} />
          )}

          {currentStep === 2 && (
            <TimeSelector
              selectedDate={bookingData.date}
              onSelectTime={handleTimeSelect}
              onBack={handleBack}
            />
          )}

          {currentStep === 3 && (
            <ContactForm
              bookingData={bookingData}
              onSubmit={handleFormSubmit}
              onBack={handleBack}
            />
          )}

          {currentStep === 4 && (
            <BookingConfirmation bookingData={bookingData} />
          )}
        </div>
      </div>
    </section>
  );
};

export default BookingFlow;
