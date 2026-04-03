import React, { useActionState, useEffect, useState } from 'react';
import { addFeedbackAction } from '../actions/feedback';
import StarRating from './StarRating';

const FeedbackForm = ({ onAdd }) => {
  const [currentRating, setCurrentRating] = useState(5);
  // React 19 useActionState hook
  const [state, formAction, isPending] = useActionState(addFeedbackAction, null);

  // Notify parent component when action succeeds
  useEffect(() => {
    if (state?.success && state.feedback) {
      onAdd(state.feedback);
      setCurrentRating(5); // Reset preview
    }
  }, [state, onAdd]);

  return (
    <form action={formAction} className="feedback-form">
      <h3>Submit Your Feedback</h3>
      
      {state?.error && <p style={{ color: '#ef4444', marginBottom: '1rem' }}>{state.error}</p>}

      <div className="input-group">
        <label>Name</label>
        <input 
          name="name"
          type="text" 
          placeholder="Enter your name"
          required
        />
      </div>
      <div className="input-group">
        <label>Email</label>
        <input 
          name="email"
          type="email" 
          placeholder="Enter your email"
          required
        />
      </div>
      <div className="input-group">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
          <label style={{ margin: 0 }}>Rating</label>
          <StarRating rating={Number(currentRating)} />
        </div>
        <input 
          name="rating"
          type="number" 
          min="1" max="5" 
          step="0.1"
          value={currentRating}
          onChange={(e) => setCurrentRating(e.target.value === '' ? '' : Number(e.target.value))}
          required
        />
      </div>
      <div className="input-group">
        <label>Message</label>
        <textarea 
          name="message"
          placeholder="Tell us what you think..."
          required
        ></textarea>
      </div>
      <button type="submit" disabled={isPending}>
        {isPending ? 'Submitting...' : 'Submit Feedback'}
      </button>
    </form>
  );
};

export default FeedbackForm;
