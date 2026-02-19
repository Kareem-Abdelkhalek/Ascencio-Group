import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import { bookingConfig } from "../../../../../data/booking/bookingConfig";
import { format, addDays, isBefore, startOfDay } from "date-fns";
import "react-calendar/dist/Calendar.css";
import "./DateSelector.css";

const DateSelector = ({ onSelectDate }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const today = startOfDay(new Date());
  const maxDate = addDays(today, bookingConfig.maxDaysInAdvance);

  // Check if a date is available (not weekend, within range)
  const isDateAvailable = (date) => {
    const dayName = format(date, "EEEE").toLowerCase();
    const businessHours = bookingConfig.businessHours[dayName];

    // Check if it's a working day
    if (!businessHours) return false;

    // Check if it's in the future
    if (isBefore(date, today)) return false;

    // Check if it's within booking window
    if (isBefore(maxDate, date)) return false;

    return true;
  };

  const handleDateChange = (date) => {
    if (isDateAvailable(date)) {
      setSelectedDate(date);
    }
  };

  const handleContinue = () => {
    if (selectedDate) {
      onSelectDate(selectedDate);
    }
  };

  // Disable tiles for unavailable dates
  const tileDisabled = ({ date }) => {
    return !isDateAvailable(date);
  };

  // Add custom class to available dates
  const tileClassName = ({ date }) => {
    if (!isDateAvailable(date)) return "calendar-tile--disabled";
    if (
      selectedDate &&
      format(date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd")
    ) {
      return "calendar-tile--selected";
    }
    return "calendar-tile--available";
  };

  return (
    <div className="date-selector">
      <div className="date-selector__header">
        <h2 className="date-selector__title">Select a Date</h2>
        <p className="date-selector__subtitle">
          Choose a day that works best for you
        </p>
      </div>

      <div className="date-selector__calendar-wrapper">
        <Calendar
          onChange={handleDateChange}
          value={selectedDate}
          minDate={today}
          maxDate={maxDate}
          tileDisabled={tileDisabled}
          tileClassName={tileClassName}
          locale="en-GB"
          showNeighboringMonth={false}
        />
      </div>

      {selectedDate && (
        <div className="date-selector__selected">
          <div className="date-selector__selected-date">
            Selected:{" "}
            <strong>{format(selectedDate, "EEEE, MMMM do, yyyy")}</strong>
          </div>
          <button
            className="date-selector__continue-btn"
            onClick={handleContinue}
          >
            Continue to Time Selection
          </button>
        </div>
      )}
    </div>
  );
};

export default DateSelector;
