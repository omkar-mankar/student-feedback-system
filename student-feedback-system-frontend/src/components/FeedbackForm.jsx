import React, { useState } from "react";
import "../styles/FeedbackForm.css";

const FeedbackForm = () => {
  const [course, setCourse] = useState("");
  const [rating, setRating] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // In real case, send data to backend
    console.log({ course, rating, feedback });
    alert("Feedback submitted successfully!");
    setCourse("");
    setRating("");
    setFeedback("");
  };

  return (
    <div className="feedback-container">
      <form className="feedback-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Course Feedback Form</h2>

        <label htmlFor="course">Select Course:</label>
        <select
          id="course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        >
          <option value="">-- Choose a course --</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Physics">Physics</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Electronics">Electronics</option>
        </select>

        <label htmlFor="rating">Rating (1 = Poor, 5 = Excellent):</label>
        <div className="rating-group">
          {[1, 2, 3, 4, 5].map((num) => (
            <label key={num}>
              <input
                type="radio"
                value={num}
                checked={rating === `${num}`}
                onChange={(e) => setRating(e.target.value)}
                required
              />
              {num}
            </label>
          ))}
        </div>

        <label htmlFor="feedback">Your Feedback:</label>
        <textarea
          id="feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Write your feedback here..."
          rows="5"
          required
        ></textarea>

        <button type="submit" className="submit-button">
          Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
