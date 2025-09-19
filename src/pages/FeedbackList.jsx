import React, { useEffect, useState } from 'react';
import { getAllFeedback } from '../api/feedback';
import './FeedbackList.css';

function FeedbackList() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFeedback = async () => {
      setLoading(true);
      try {
        const res = await getAllFeedback();
        setFeedbacks(res);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch feedback.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, []);

  return (
    <div className="feedback-list-container">
      <h2>User Feedback</h2>

      {loading && <p>Loading feedback...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        feedbacks.length === 0 ? (
          <p>No feedback submitted yet.</p>
        ) : (
          <ul className="feedback-list">
            {feedbacks.map((fb) => (
              <li key={fb._id} className="feedback-item">
                <h4>{fb.name} ({fb.email})</h4>
                <p>{fb.message}</p>
                {fb.createdAt && (
                  <small className="feedback-date">
                    Submitted on {new Date(fb.createdAt).toLocaleString()}
                  </small>
                )}
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}

export default FeedbackList;
