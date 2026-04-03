import React, { useState, useCallback } from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const handleAddFeedback = useCallback((newFeedback) => {
    setFeedbacks(prev => [newFeedback, ...prev]);
  }, []);

  const handleRemoveFeedback = useCallback((id) => {
    setFeedbacks(prev => prev.filter(f => f.id !== id));
  }, []);

  return (
    <div className="container">
      <header>
        <h1>User Feedback Portal</h1>
        <p>We value your thoughts. Let us know how we're doing!</p>
      </header>

      <main className="content">
        <div className="form-section">
          <FeedbackForm onAdd={handleAddFeedback} />
        </div>

        <div className="list-section">
          <FeedbackList 
            feedbacks={feedbacks} 
            onRemove={handleRemoveFeedback} 
          />
        </div>
      </main>
      
      <footer className="app-footer">
        &copy; {new Date().getFullYear()} Day 4 Assessment - Feedback Portal
      </footer>
    </div>
  );
}

export default App;
