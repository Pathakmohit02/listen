import React from 'react';
import './Hero.css';
import LightRays from './LightRays';

const Hero = () => {
  return (
    <section className="hero-section">
      {/* This div contains LightRays and will be the responsive image container */}
      <div className="hero-image-responsive-container">
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />
      </div>

      {/* This div will be the responsive text container with white background */}
      <div className="hero-text-responsive-container">
        <div className="hero-text-container-mobile">
          <h1>LISTENING EAR COUNSELLING & CONSULTANCY PTE. LTD.</h1>
          <button className="get-started-button">Get Started</button>
        </div>
      </div>

      {/* Original desktop content, hidden on small screens */}
      <div className="hero-content">
        <div className="hero-text-container">
          <h1>LISTENING EAR COUNSELLING & CONSULTANCY PTE. LTD.</h1>
          <button className="get-started-button">Get Started</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
