import React from "react";
import "./Help.css"; // Assuming you have a CSS file for styling

function HelpCenterPage() {
  return (
    <div className="help-center">
      <h1>Help Center</h1>

      <p>Welcome to the EventSathi Help Center. Here you’ll find answers to common questions and guides to help you make the most of our platform.</p>

      <h3>Getting Started</h3>
      <ul>
        <li>How to create an account?</li>
        <li>How to plan a new event?</li>
        <li>How to invite guests?</li>
      </ul>

      <h3>Account & Security</h3>
      <ul>
        <li>How to reset my password?</li>
        <li>How to change my email address?</li>
        <li>Is my personal data safe?</li>
      </ul>

      <h3>Billing & Payments</h3>
      <ul>
        <li>What payment methods are accepted?</li>
        <li>How to upgrade my plan?</li>
        <li>Understanding my invoice</li>
      </ul>

      <h3>Need More Help?</h3>
      <p>
        If you can’t find the answer you’re looking for, please contact our support team at <a href="mailto:support@eventsathi.com">support@eventsathi.com</a>.
      </p>
    </div>
  );
}

export default HelpCenterPage;
