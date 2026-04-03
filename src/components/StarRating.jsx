import React from 'react';

const StarRating = ({ rating }) => {
  const percentage = (rating / 5) * 100;
  
  return (
    <div className="star-outer" title={`${rating}/5`}>
      <div className="star-inner" style={{ width: `${percentage}%` }}>
        ★★★★★
      </div>
      <div className="star-empty">
        ★★★★★
      </div>
    </div>
  );
};

export default StarRating;
