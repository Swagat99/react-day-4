import React from 'react';
import StarRating from './StarRating';

const FeedbackList = ({ feedbacks, onRemove }) => {
  if (feedbacks.length === 0) {
    return <div className="no-feedback">No feedback submitted yet.</div>;
  }

  return (
    <div className="feedback-list">
      <h3>Recent Submissions</h3>
      {feedbacks.map(f => (
        <div key={f.id} className="feedback-item">
          <div className="feedback-header">
            <div className="user-info">
              <strong>{f.name}</strong>
              <span className="rating-score">{f.rating.toFixed(1)}/5</span>
            </div>
            <StarRating rating={f.rating} />
          </div>
          <div className="email">{f.email}</div>
          <p className="message">{f.message}</p>
          <div className="footer">
            <span className="date">{new Date(f.createdAt).toLocaleDateString()}</span>
            <button onClick={() => onRemove(f.id)} className="delete-btn">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeedbackList;
