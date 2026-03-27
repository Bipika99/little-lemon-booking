import React, { useState, useReducer } from "react";

const updateTimes = (state, action) => {
  return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
};

const initializeTimes = () => {
  return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
};

const BookingForm = () => {
  const [date, setDate] = useState("");
  const [times, setTimes] = useState("17:00");
  const [guests, setGuests] = useState("1");
  const [occasion, setOccasion] = useState("Birthday");
  const [notes, setNotes] = useState("");

  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes,
  );

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    setDate(newDate);
    dispatch({ type: "UPDATE_TIMES", payload: newDate });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Reservation request sent!");
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <article className="booking-page">
      <header className="form-header">
        <h2>Restaurant Reservation Form</h2>
        <p>Please Fill Out The Form Below To Reserve A Table.</p>
      </header>

      <section className="booking-container">
        <form className="booking-form" onSubmit={handleSubmit}>
          <label>
            Number of People
            <select value={guests} onChange={(e) => setGuests(e.target.value)}>
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </label>

          <div style={{ display: "flex", gap: "10px" }}>
            <label style={{ flex: 1 }}>
              Date
              <input
                type="date"
                value={date}
                min={today}
                onChange={handleDateChange}
                required
              />
            </label>
            <label style={{ flex: 1 }}>
              Time
              <select
                value={times}
                onChange={(e) => setTimes(e.target.value)}
                required
              >
                {availableTimes.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label>
            Occasion
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
            >
              <option>Birthday</option>
              <option>Anniversary</option>
            </select>
          </label>

          <label>
            Additional Preferences
            <textarea
              placeholder="Write Something..."
              rows="4"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>

          <button
            type="submit"
            className="btn-confirm"
            disabled={!date || !times}
          >
            Confirm
          </button>
        </form>
      </section>
    </article>
  );
};

export default BookingForm;
