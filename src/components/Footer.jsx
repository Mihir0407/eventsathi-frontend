import React, { useState } from 'react';
import './Footer.css';
import { submitFeedback } from '../api/feedback'; // your API file

function Footer() {
  const [feedback, setFeedback] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFeedback({
      ...feedback,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitFeedback(feedback);
      alert('Thank you for your feedback!');
      setFeedback({
        name: '',
        email: '',
        message: '',
      });
    } catch (error) {
      console.error(error);
      alert('Something went wrong while sending your feedback.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left section - Logo and Description */}
        <div className="footer-section">
          <h3 className="footer-logo">
            <i className="fas fa-calendar-alt"></i> EventSathi
          </h3>
          <p className="footer-description">
            Create amazing events, manage guests, and celebrate life’s special moments with our comprehensive event planning platform.
          </p>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f"></i></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><a href="/features">Features</a></li>
            <li><a href="/help-center">Help Center</a></li>
            <li><a href="/blog">Blog</a></li>
          </ul>
        </div>

        {/* Legal Links */}
        <div className="footer-section">
          <h4>Legal</h4>
          <ul className="footer-links">
            <li><a href="/privacy-policy">Privacy Policy</a></li>
            <li><a href="/terms-and-conditions">Terms & Conditions</a></li>
            <li><a href="/refund-policy">Refund Policy</a></li>
          </ul>
        </div>

        {/* Contact Us */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <ul className="contact-list">
            <li><i className="fas fa-envelope"></i> support@eventsathi.com</li>
            <li><i className="fas fa-phone"></i> +91 8401447054</li>
            <li><i className="fas fa-map-marker-alt"></i> Gandhinagar</li>
          </ul>
        </div>

        {/* Feedback Form */}
        <div className="footer-section feedback-section">
          <h4>Feedback</h4>
          <form onSubmit={handleSubmit} className="feedback-form">
            <input
              type="text"
              name="name"
              value={feedback.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
            />
            <input
              type="email"
              name="email"
              value={feedback.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
            />
            <textarea
              name="message"
              value={feedback.message}
              onChange={handleChange}
              placeholder="Your Feedback"
              rows="3"
              required
            ></textarea>
            <button type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Feedback'}
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} EventSathi. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
