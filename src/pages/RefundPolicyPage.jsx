import React from "react";
import "./Refund.css";

function RefundPolicyPage() {
  return (
    <div className="refund-policy">
      <h1>Refund Policy</h1>
      <p>
        Thank you for choosing EventSathi. We want you to be completely satisfied with our services.
        Please review our refund policy below.
      </p>

      <h3>Refund Eligibility</h3>
      <p>
        Refunds may be issued under the following circumstances:
      </p>
      <ul>
        <li>If a technical error prevents access to paid features.</li>
        <li>If you cancel your subscription within 7 days of purchase.</li>
        <li>Any other scenario deemed appropriate by our support team.</li>
      </ul>

      <h3>Non-Refundable Items</h3>
      <p>
        Certain services or features are non-refundable, including:
      </p>
      <ul>
        <li>Custom event designs once delivered.</li>
        <li>Third-party services or integrations.</li>
      </ul>

      <h3>How to Request a Refund</h3>
      <p>
        To request a refund, please contact our support team at{" "}
        <a href="mailto:support@eventsathi.com">support@eventsathi.com</a> with
        your order details and reason for the request.
      </p>

      <h3>Processing Time</h3>
      <p>
        Approved refunds will be processed within 7-10 business days. Refunds
        will be issued back to the original payment method.
      </p>

      <p>
        For any questions, feel free to reach out to our team. We’re here to help!
      </p>
    </div>
  );
}

export default RefundPolicyPage;
