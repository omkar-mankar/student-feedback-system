import React, { useState } from 'react';
import api from '../api';

const SubmitFeedback = () => {
  const [courseId, setCourseId] = useState('');
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    await api.post('/submit_feedback', { course_id: courseId, rating, comment });
    alert('Feedback submitted');
  };
 
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Course ID" value={courseId} onChange={(e) => setCourseId(e.target.value)} />
      <input type="number" placeholder="Rating (1-5)" value={rating} onChange={(e) => setRating(e.target.value)} />
      <textarea placeholder="Comment" value={comment} onChange={(e) => setComment(e.target.value)} />
      <button type="submit">Submit Feedback</button>
    </form>
  );
};

export default SubmitFeedback;