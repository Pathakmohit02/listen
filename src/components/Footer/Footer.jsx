import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-content-main">
        <div className="footer-brand">
          <img src="/logo.png" alt="Listening Ear Logo" className="footer-logo" />
          <p className="footer-slogan">Hope and Noticable Change</p>
          <p className="footer-description">Delivered with Empathy, Powered by Science</p>
          <p className="footer-company-info">
            Listening Ear Counselling & Consultancy Pte. Ltd. in Singapore, offers personalised mental health services
            including Individual, Couples, Marriage, Family, LGBTQIA+ and Addiction counselling and Trauma
            therapy through both in-person and tele health sessions.
          </p>
          <div className="footer-social-icons">
            <a href="#" className="social-icon"><img src="/linkedin.png" alt="LinkedIn" /></a>
            <a href="#" className="social-icon"><img src="/fb.png" alt="Facebook" /></a>
            <a href="#" className="social-icon"><img src="/ig.png" alt="Instagram" /></a>
            <a href="#" className="social-icon"><img src="/email.png" alt="Email" /></a>
            <a href="#" className="social-icon"><img src="/whatsapp.png" alt="WhatsApp" /></a>
          </div>
        </div>

        <div className="footer-links-group">
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Our Fees</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Testimonials</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Our Services</h4>
            <ul>
              <li><a href="#">Individual Counselling</a></li>
              <li><a href="#">Marriage Counselling</a></li>
              <li><a href="#">Couple Counselling</a></li>
              <li><a href="#">Family Counselling</a></li>
              <li><a href="#">LGBTQIA+ Counselling</a></li>
              <li><a href="#">Addiction Counselling</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Clinic Address</h4>
            <p>A Space Between</p>
            <p>International Plaza</p>
            <p>10 Anson Road, #28-14</p>
            <p>Singapore 079903</p>
            <p className="mrt-station">Exit C at Tanjong Pagar MRT Station</p>

            <h4>Registered Address</h4>
            <p>Listening Ear Counselling & Consultancy Pte. Ltd.</p>
            <p>70 Shenton Way, #21-05 Eon Shenton</p>
            <p>Singapore 079118</p>
          </div>
        </div>
      </div>

      <div className="footer-clinical-hours">
        <h4>Our Clinical Hours</h4>
        <ul>
          <li>Mon to Fri: 8am-8pm</li>
          <li>Closed on Weekends and Public Holidays</li>
          <li>Strictly By Appointment Only</li>
        </ul>
      </div>

      <div className="footer-bottom">
        <p>Copyright (C) 2024 Listening Ear Counselling & Consultancy Pte. Ltd. All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
