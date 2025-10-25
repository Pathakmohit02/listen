import React from 'react';
import './TestimonialCard.css';

const TestimonialCard = ({ name, date, rating, review, imageUrl, initial }) => {
  return (
    <div className="testimonial-card">
      <div className="card-header">
        <div className="user-info">
          {imageUrl ? (
            <img src={imageUrl} alt={name} className="user-image" />
          ) : (
            <div className="user-initial">{initial}</div>
          )}
          <div className="user-details">
            <p className="user-name">{name}</p>
            <p className="review-date">{date}</p>
          </div>
        </div>
        <img src="/gicon.png" alt="Google" className="google-icon" />
      </div>
      <div className="rating">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < rating ? 'star filled' : 'star'}>★</span>
        ))}
      </div>
      <p className="review-text">{review}</p>
      <button className="read-more-button">Read more</button>
    </div>
  );
};

export default TestimonialCard;
