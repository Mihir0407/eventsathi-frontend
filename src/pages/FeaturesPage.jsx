import React from "react";
import "./Features.css"; // Assuming you have a CSS file for styling

function FeaturesPage() {
  return (
    <div className="features-page">
      <h1>EventSathi Features</h1>

      <section className="features-section">
        <div className="feature-card">
          <h3>Create Beautiful Invitations</h3>
          <p>
            Design custom digital invitations for any event with stunning templates and personalized themes.
          </p>
        </div>

        <div className="feature-card">
          <h3>Manage RSVPs Effortlessly</h3>
          <p>
            Track your guests’ responses in real-time, send reminders, and stay organized without stress.
          </p>
        </div>

        <div className="feature-card">
          <h3>Event Dashboard</h3>
          <p>
            Get a comprehensive view of all your events, including attendee lists, schedules, and updates—all in one place.
          </p>
        </div>

        <div className="feature-card">
          <h3>Sub-Events & Activities</h3>
          <p>
            Plan multiple sessions or sub-events under one main event. Perfect for weddings, conferences, or festivals!
          </p>
        </div>

        <div className="feature-card">
          <h3>Photo Gallery</h3>
          <p>
            Showcase event memories with a beautiful gallery your guests can revisit anytime.
          </p>
        </div>

        <div className="feature-card">
          <h3>Mobile Friendly</h3>
          <p>
            Access EventSathi on any device. Manage your events seamlessly on mobile, tablet, or desktop.
          </p>
        </div>
      </section>
    </div>
  );
}

export default FeaturesPage;
