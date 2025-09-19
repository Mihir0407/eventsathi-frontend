import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { createRSVP } from "../api/rsvp";
import "./EventPage.css";

function EventPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rsvpForm, setRsvpForm] = useState({
    name: "",
    email: "",
    response: "attending",
    attendingCount: 1,
  });
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get(`https://eventsathi-backend.onrender.com/api/events/${id}`);
        setEvent(response.data);
      } catch (error) {
        console.error("Error fetching event:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setRsvpForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? e.target.checked
          : name === "attendingCount"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const submission = {
      ...rsvpForm,
      attending: rsvpForm.response === "attending",
      attendingCount:
        rsvpForm.response === "attending"
          ? rsvpForm.attendingCount > 0
            ? rsvpForm.attendingCount
            : 1
          : 0,
      event: id,
    };
    delete submission.response;

    try {
      await createRSVP(submission);
      setRsvpSubmitted(true);
    } catch (err) {
      console.error("RSVP submission failed:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const copyUPIToClipboard = async () => {
    if (!event?.upiId) return;
    try {
      await navigator.clipboard.writeText(event.upiId);
      alert("UPI ID copied to clipboard!");
    } catch {
      alert("Failed to copy UPI ID. Please copy manually.");
    }
  };

  const resolveImageUrl = (image) => {
    if (!image) return "";
    return image.startsWith("http") ? image : `https://eventsathi-backend.onrender.com/uploads/${image}`;
  };

  if (loading) return <p className="loading-text">Loading event details...</p>;
  if (!event) return <p className="error-text">Event not found.</p>;

  return (
    <div className="event-container">
      <h1 className="event-title">{event.title}</h1>

      {event.image && (
        <img
          src={resolveImageUrl(event.image)}
          alt={event.title}
          className="event-image"
        />
      )}

      <div className="event-details">
        <p>
          <strong>Date:</strong> {new Date(event.date).toLocaleDateString()}
        </p>
        <p>
          <strong>Location:</strong> {event.location}
        </p>
        <p>
          <strong>Description:</strong> {event.description}
        </p>
      </div>

      {event.subEvents?.length > 0 && (
        <div className="sub-event-list">
          <h3>Sub Events</h3>
          <ul>
            {event.subEvents.map((sub, index) => (
              <li key={index} className="sub-event-item">
                <h4>{sub.title}</h4>
                {sub.image && (
                  <img
                    src={resolveImageUrl(sub.image)}
                    alt={sub.title}
                    className="event-image"
                  />
                )}
                {sub.date && (
                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(sub.date).toLocaleDateString()}
                  </p>
                )}
                {sub.location && (
                  <p>
                    <strong>Location:</strong> {sub.location}
                  </p>
                )}
                {sub.description && (
                  <p>
                    <strong>Description:</strong> {sub.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {!rsvpSubmitted ? (
        <div className="rsvp-section">
          <h3>RSVP to this event:</h3>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={rsvpForm.name}
              onChange={handleChange}
              required
              disabled={submitting}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={rsvpForm.email}
              onChange={handleChange}
              required
              disabled={submitting}
            />
            <select
              name="response"
              value={rsvpForm.response}
              onChange={handleChange}
              required
              disabled={submitting}
            >
              <option value="attending">Attending</option>
              <option value="not attending">Not Attending</option>
            </select>

            {rsvpForm.response === "attending" && (
              <>
                <input
                  type="number"
                  name="attendingCount"
                  min="1"
                  max="20"
                  placeholder="Number of people attending"
                  value={rsvpForm.attendingCount}
                  onChange={handleChange}
                  required
                  disabled={submitting}
                />
                <small className="input-helper-text">
                  Please enter the number of people attending with you.
                </small>
              </>
            )}

            <button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit RSVP"}
            </button>
            {error && <p className="rsvp-error">{error}</p>}
          </form>
        </div>
      ) : (
        <p className="rsvp-success">🎉 Thank you for your RSVP!</p>
      )}

      <div className="gift-section">
        <h3>Want to send a gift?</h3>

        {event.upiId && (
          <div className="upi-info">
            <p>
              <strong>UPI ID:</strong> {event.upiId}
            </p>
            <button className="copy-button" onClick={copyUPIToClipboard}>
              Copy UPI ID
            </button>
          </div>
        )}

        {event.qrCode && (
          <div className="qr-section">
            <img
              src={resolveImageUrl(event.qrCode)}
              alt="Gift QR Code"
              className="qr-image"
            />
            <p>Scan to send a gift</p>
          </div>
        )}

        <a
          href="https://www.amazon.in/?tag=youraffiliateid-21"
          target="_blank"
          rel="noopener noreferrer"
          className="amazon-link"
        >
          Send a Gift via Amazon
        </a>
      </div>
    </div>
  );
}

export default EventPage;
