  import React from 'react';
  import TestimonialCard from './TestimonialCard';
  import './TestimonialSection.css';

  const testimonials = [
    {
      name: 'Edwin Low',
      date: '15 June 2025',
      rating: 5,
      review: 'I started therapy with Karl in 2025, and he has always been very professional and effective in addressing my concerns and worrie...',
      imageUrl: '/edwin.png', // No image in the provided example for Edwin
      initial: '/gicon.png'
    },
    {
      name: 'Brendan',
      date: '5 June 2025',
      rating: 5,
      review: 'Karl changed my life! Yes it may sound prosaic or cliched- however therapy by the right professional really does help. Went to him...',
      imageUrl: '/bre.png', // No image in the provided example for Brendan
      initial: 'B'
    },
    {
      name: 'Joel Parsons',
      date: '28 May 2025',
      rating: 5,
      review: 'Karl is very gentle, grounded, and easy to open up to. His calm presence has been a steady support in navigating difficult moments so...',
      imageUrl: 'joel.png', // No image in the provided example for Joel
      initial: 'J'
    },
    {
      name: 'Claire Lee',
      date: '10 May 2025',
      rating: 5,
      review: 'Karl is kind, humorous, and deeply empathetic. His non-judgmental approach in therapy has helped me greatly in my healing journey. He...',
      imageUrl: '/c.png', // No image in the provided example for Claire
      initial: 'C'
    },
  ];

  const TestimonialSection = () => {
    return (
      <section className="testimonial-section">
        <div className="testimonial-header">
          <h2>Testimonials -</h2>
          <h3>What Clients Say About Us</h3>
          <h4>EXCELLENT</h4>
          <div className="overall-rating">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="overall-star filled">★</span>
            ))}
            <p>Based on <span>56 reviews</span></p>
          </div>
          <img src="/googlelogo.png" alt="Google Logo" className="google-logo" />
        </div>
        <div className="testimonial-cards-container">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </section>
    );
  };

  export default TestimonialSection;
