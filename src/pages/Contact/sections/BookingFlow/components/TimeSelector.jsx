import React, { useState, useEffect } from "react";
import { format, setHours, setMinutes, addMinutes, isBefore } from "date-fns";
import { bookingConfig } from "../../../../../data/booking/bookingConfig";
import { ArrowLeft, Clock } from "lucide-react";
import "./TimeSelector.css";

const TimeSelector = ({ selectedDate, onSelectTime, onBack }) => {
  const [selectedDuration, setSelectedDuration] = useState(60);
  const [selectedTime, setSelectedTime] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [bookedSlots, setBookedSlots] = useState([]);

  useEffect(() => {
    if (selectedDate) {
      fetchBookedSlots();
    }
  }, [selectedDate]);

  useEffect(() => {
    if (selectedDate) {
      generateTimeSlots();
    }
  }, [selectedDate, selectedDuration, bookedSlots]);

  const fetchBookedSlots = async () => {
    try {
      const dateStr = format(selectedDate, "yyyy-MM-dd");
      const response = await fetch(
        `http://localhost:5000/api/booked-slots?date=${dateStr}`,
      );
      const data = await response.json();
      setBookedSlots(data.bookedSlots || []);
    } catch (err) {
      console.error("Failed to fetch booked slots:", err);
    }
  };

  const generateTimeSlots = () => {
    const dayName = format(selectedDate, "EEEE").toLowerCase();
    const businessHours = bookingConfig.businessHours[dayName];

    if (!businessHours) {
      setAvailableSlots([]);
      return;
    }

    const slots = [];
    const { start, end } = businessHours;
    const now = new Date();
    const isToday =
      format(selectedDate, "yyyy-MM-dd") === format(now, "yyyy-MM-dd");

    let currentTime = setMinutes(setHours(selectedDate, start), 0);
    const endTime = setMinutes(setHours(selectedDate, end), 0);

    while (isBefore(currentTime, endTime)) {
      const slotEnd = addMinutes(
        currentTime,
        selectedDuration + bookingConfig.bufferBetweenCalls,
      );

      if (
        isBefore(slotEnd, endTime) ||
        format(slotEnd, "HH:mm") === format(endTime, "HH:mm")
      ) {
        if (!isToday || isBefore(now, currentTime)) {
          const timeStr = format(currentTime, "HH:mm");
          if (!bookedSlots.includes(timeStr)) {
            slots.push({
              time: currentTime,
              label: format(currentTime, "h:mm a"),
            });
          }
        }
      }

      currentTime = addMinutes(currentTime, bookingConfig.slotInterval);
    }

    setAvailableSlots(slots);
  };

  const handleTimeSelect = (slot) => {
    setSelectedTime(slot);
  };

  const handleContinue = () => {
    if (selectedTime) {
      onSelectTime(selectedTime.time, selectedDuration);
    }
  };

  return (
    <div className="time-selector">
      <button className="time-selector__back" onClick={onBack}>
        <ArrowLeft size={20} />
        Back to Calendar
      </button>

      <div className="time-selector__header">
        <h2 className="time-selector__title">Select Time & Duration</h2>
        <p className="time-selector__subtitle">
          {format(selectedDate, "EEEE, MMMM do, yyyy")}
        </p>
      </div>

      <div className="time-selector__durations">
        <div className="time-selector__durations-label">Call Duration:</div>
        <div className="time-selector__duration-options">
          {bookingConfig.durations.map((duration) => (
            <button
              key={duration.value}
              className={`time-selector__duration-btn ${
                selectedDuration === duration.value
                  ? "time-selector__duration-btn--active"
                  : ""
              }`}
              onClick={() => setSelectedDuration(duration.value)}
            >
              <Clock size={18} />
              {duration.label}
            </button>
          ))}
        </div>
      </div>

      {availableSlots.length > 0 ? (
        <div className="time-selector__slots">
          {availableSlots.map((slot, index) => (
            <button
              key={index}
              className={`time-selector__slot ${
                selectedTime?.label === slot.label
                  ? "time-selector__slot--selected"
                  : ""
              }`}
              onClick={() => handleTimeSelect(slot)}
            >
              {slot.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="time-selector__no-slots">
          <p>
            No available time slots for this date. Please select another day.
          </p>
        </div>
      )}

      {selectedTime && (
        <div className="time-selector__selected">
          <div className="time-selector__selected-info">
            Selected: <strong>{selectedTime.label}</strong> ({selectedDuration}{" "}
            minutes)
          </div>
          <button
            className="time-selector__continue-btn"
            onClick={handleContinue}
          >
            Continue to Details
          </button>
        </div>
      )}
    </div>
  );
};

export default TimeSelector;
