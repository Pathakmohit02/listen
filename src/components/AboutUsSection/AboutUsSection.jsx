import React from 'react';
import './AboutUsSection.css';

const AboutUsSection = () => {
  return (
    <section className="about-us-section">
      <div className="about-us-content">
        <img src="/About.png" alt="Karl Desouza" className="about-us-image" />
        <div className="about-us-text-container">
          <h2>Karl Desouza</h2>
          <h3>Lead Therapist</h3>
          <p>
            The therapist, coach, mediator with a welcoming smile, a compassionate heart, an infectious laugh and a bald shiny head! Warm, gentle, unassuming, and always approachable.
          </p>
          <p>
            Yet a thoroughly trained, experienced, professional with over 20 years of working, accompanying, & journeying with clients of diverse, nationalities, ethnicities, religions, cultures, genders, sexual orientations in a variety of international settings. Witnessing hope and measurable change, delivering care with empathy, firmly grounded in science.
          </p>
          <p>At Listening Ear Counselling & Consultancy Pte Ltd, we believe in the adage hope to heal and healing to hope. We believe in translating hope into a better life with science, skill, and love. We are dedicated to helping individuals, couples, and families harness their inner strengths and regain control over their lives to become their best selves.</p>
          <button className="read-more-button">Read More</button>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
