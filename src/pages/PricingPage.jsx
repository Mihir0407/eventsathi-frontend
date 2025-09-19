import React from "react";
import "./Pricing.css"

function PricingPage() {
  return (
    <div className="pricing-page">
      <h1>Our Pricing Plans</h1>

      <section className="pricing-section">
        {/* Free Plan */}
        <div className="pricing-card">
          <h3>Free Plan</h3>
          <p className="price">$0<span>/month</span></p>
          <ul>
            <li>Create Events</li>
            <li>Basic Invitations</li>
            <li>RSVP Tracking</li>
            <li>Limited Gallery Access</li>
          </ul>
          <button>Get Started</button>
        </div>

        {/* Standard Plan */}
        <div className="pricing-card featured">
          <h3>Standard Plan</h3>
          <p className="price">$9.99<span>/month</span></p>
          <ul>
            <li>Everything in Free Plan</li>
            <li>Custom Invitation Designs</li>
            <li>Unlimited RSVPs</li>
            <li>Full Photo Gallery</li>
          </ul>
          <button>Choose Plan</button>
        </div>

        {/* Premium Plan */}
        <div className="pricing-card">
          <h3>Premium Plan</h3>
          <p className="price">$19.99<span>/month</span></p>
          <ul>
            <li>All Standard Features</li>
            <li>Priority Support</li>
            <li>Analytics & Reports</li>
            <li>Sub-Event Management</li>
          </ul>
          <button>Choose Plan</button>
        </div>
      </section>
    </div>
  );
}

export default PricingPage;
