import React from "react";
import "./privacy.css";

function PrivacyPolicy() {
  return (
    <div className="privacy-policy container py-5">
      <h1>Privacy Policy</h1>
      <p>Last updated: July 2025</p>

      <p>
        At EventSathi, user trust and data protection form the foundation of our digital practices. This Privacy Policy outlines how information is handled while using our platform and associated services.
      </p>

      <h3>Information Handling</h3>
      <p>
        During user interactions with the platform—such as account creation, event management, or support communication—certain identifiers like name, email, and contact details may be submitted to facilitate service functionality.
      </p>

      <h3>Purpose of Processing</h3>
      <p>Submitted information may be processed to:</p>
      <ul>
        <li>Enable platform functionality and personalized experiences</li>
        <li>Maintain operational communication regarding user activities</li>
        <li>Enhance features and ensure technical efficiency</li>
        <li>Support promotional or update notifications based on user preferences</li>
        <li>Meet regulatory and legal responsibilities where applicable</li>
      </ul>

      <h3>Data Security & Confidentiality</h3>
      <p>
        All information is treated with strict confidentiality. Collaboration with third-party service providers, if any, is bound by secure, privacy-compliant agreements. No personal data is sold or rented under any circumstances.
      </p>

      <h3>Rights & Access</h3>
      <p>
        Users may be entitled, under relevant laws, to access, amend, or request removal of their stored data. Such requests can be directed to our support team at <a href="mailto:support@eventsathi.com">support@eventsathi.com</a>.
      </p>

      <h3>Policy Updates</h3>
      <p>
        This document may be revised periodically to reflect changes in operations or compliance. The latest version will always be accessible on this page.
      </p>

      <h3>Contact</h3>
      <p>
        For any questions or concerns regarding data use or this policy, please contact us at <a href="mailto:support@eventsathi.com">support@eventsathi.com</a>.
      </p>
    </div>
  );
}

export default PrivacyPolicy;
