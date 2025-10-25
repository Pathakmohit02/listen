import './App.css'
import Navbar from "./components/Navbar/Navbar";
import TeamSection from './components/TeamSection/TeamSection';
import Hero from './components/Hero/Hero'; // Import the Hero component
import AboutUsSection from './components/AboutUsSection/AboutUsSection'; // Import the AboutUsSection component
import DomeGallery from './components/DomeGallery/DomeGallery'; // Import the DomeGallery component
import SpotlightCard from './components/SpotlightCard/SpotlightCard'; // Import the SpotlightCard component
import TestimonialSection from './components/TestimonialSection/TestimonialSection';
import Footer from './components/Footer/Footer';

function App() {
  

  return (
    <>
    <Navbar/>
    <Hero/> {/* Render the Hero component */}
    <AboutUsSection/> {/* Render the AboutUsSection component */}
    <TeamSection/>
    <div style={{ width: '100vw', height: '100vh' }}>
      <DomeGallery 
        images={[
          '/image1.jpeg',
          '/image2.jpg',
          '/image3.png',
          '/image4.jpeg',
          '/image5.jpeg',
          '/image6.jpeg',
          '/image7.jpeg',
          '/image8.jpeg',
        ]} />
    </div>
    <section className="spotlight-cards-section">
        <h2>What Sets us Apart</h2>
        <p className="spotlight-intro-text">
          At Listening Ear Counselling & Consultancy Pte Ltd, what sets us apart is our holistic, one-stop support system spearheaded by Karl, whose diverse expertise means you receive tailored care for everything from trauma and addiction to daily stresses; all under one roof.
        </p>
        <div className="spotlight-cards-container">
          <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(196, 196, 196, 0.2)">
            <div className="spotlight-card-content-inner">
              <div className="spotlight-card-number" style={{ backgroundColor: '#d3d3d3' }}>1.</div>
              <p className="spotlight-card-description">Holistic, One-Stop Support</p>
            </div>
          </SpotlightCard>
          <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(255, 192, 203, 0.2)">
            <div className="spotlight-card-content-inner">
              <div className="spotlight-card-number" style={{ backgroundColor: '#f8c8cc' }}>2.</div>
              <p className="spotlight-card-description">Personalised, Evidence-Based Care</p>
            </div>
          </SpotlightCard>
          <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(255, 223, 186, 0.2)">
            <div className="spotlight-card-content-inner">
              <div className="spotlight-card-number" style={{ backgroundColor: '#f0d7bb' }}>3.</div>
              <p className="spotlight-card-description">Culturally Attuned & Gender-Sensitive</p>
            </div>
          </SpotlightCard>
          <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(173, 216, 230, 0.2)">
            <div className="spotlight-card-content-inner">
              <div className="spotlight-card-number" style={{ backgroundColor: '#a9dce2' }}>4.</div>
              <p className="spotlight-card-description">Expertise Across Life Stages</p>
            </div>
          </SpotlightCard>
          <SpotlightCard className="custom-spotlight-card" spotlightColor="rgba(221, 160, 221, 0.2)">
            <div className="spotlight-card-content-inner">
              <div className="spotlight-card-number" style={{ backgroundColor: '#e0b0b9' }}>5.</div>
              <p className="spotlight-card-description">Safe, Non-Judgmental Space</p>
            </div>
          </SpotlightCard>
        </div>
    </section>
     <TestimonialSection/>
     <Footer/>
    </>
  )
}

export default App
