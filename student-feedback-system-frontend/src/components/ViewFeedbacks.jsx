import React, { useEffect, useState } from 'react';
import api from '../api';
const ViewFeedbacks = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  useEffect(() => {
    api.get('/all_feedbacks').then(res => setFeedbacks(res.data));
  }, []);
  return (
    <div>
      <h2>All Feedbacks</h2>
      {feedbacks.map(f => (
        <div key={f._id}>
          <p>Course: {f.course_id}</p>
          <p>Rating: {f.rating}</p>
          <p>Comment: {f.comment}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};
export default ViewFeedbacks;
