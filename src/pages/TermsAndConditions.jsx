import React from "react";
import "./Terms.css"; // Ensure your CSS file styles this component properly

function TermsAndConditions() {
  return (
    <div className="terms-conditions container py-5">
      <h1>Terms & Conditions</h1>
      <p>Effective Date: July 2025</p>

      <p>
        Welcome to EventSathi. These Terms and Conditions govern your use of our website and services. By accessing or using our platform, you indicate your acceptance of these terms and agree to comply with all applicable laws and regulations.
      </p>

      <h3>1. Acceptance of Terms</h3>
      <p>
        Access or continued use of EventSathi constitutes a binding agreement to these Terms. If you do not agree with any part of these Terms, you must discontinue use of the platform immediately.
      </p>

      <h3>2. Use of the Service</h3>
      <ul>
        <li>Users must be at least 18 years old to register or interact with core features.</li>
        <li>Use of the platform must comply with all applicable laws and community standards.</li>
        <li>Any form of unauthorized access, manipulation, or disruption of platform functionality is strictly prohibited.</li>
      </ul>

      <h3>3. Account Responsibility</h3>
      <p>
        Users are responsible for maintaining the confidentiality of login credentials and for all actions carried out under their account. Prompt notification of unauthorized access is encouraged to safeguard account security.
      </p>

      <h3>4. Intellectual Property</h3>
      <p>
        All logos, designs, code, trademarks, text, and other assets displayed on EventSathi are proprietary to the platform or its licensors and are protected by applicable intellectual property laws. No materials may be copied or reused without explicit written consent.
      </p>

      <h3>5. UPI ID & QR Code Submissions</h3>
      <p>
        Users who choose to submit UPI IDs and QR code images for gifting or payments are solely responsible for ensuring the validity and ownership of the provided details. EventSathi does not guarantee or verify the correctness or authenticity of user-submitted UPI or QR data.
      </p>
      <p>
        Any misuse, impersonation, or fraudulent activity involving UPI or QR code submissions will result in account suspension and may be subject to legal action. EventSathi reserves the right to report such actions to relevant authorities.
      </p>

      <h3>6. Termination</h3>
      <p>
        EventSathi reserves the right to suspend or permanently terminate user access without notice in the event of a violation of these Terms, abusive behavior, or activities deemed harmful to the platform or other users.
      </p>

      <h3>7. Modifications to Terms</h3>
      <p>
        These Terms may be updated periodically. Any changes will be reflected on this page with a revised effective date. Continued use of the platform following such changes constitutes acceptance of the updated Terms.
      </p>

      <h3>8. Contact</h3>
      <p>
        For questions or concerns regarding these Terms & Conditions, please{" "}
        <a href="/contact">contact us</a> or email{" "}
        <a href="mailto:support@eventsathi.com">support@eventsathi.com</a>.
      </p>
    </div>
  );
}

export default TermsAndConditions;
