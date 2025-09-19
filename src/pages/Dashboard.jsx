import React, { useEffect, useState } from "react";
import { fetchUserEvents, deleteEvent } from "../api/event";
import { fetchRsvpsForEvent } from "../api/rsvp";
import { useNavigate, Link } from "react-router-dom";
import "../styles.css";
import "./Dashboard.css";

function Dashboard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rsvps, setRsvps] = useState({});
  const [rsvpStats, setRsvpStats] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const token = localStorage.getItem("token");
        const eventData = await fetchUserEvents(token);
        setEvents(eventData);

        const allRsvps = {};
        const statsMap = {};

        for (const event of eventData) {
          const eventRsvps = await fetchRsvpsForEvent(event._id);
          allRsvps[event._id] = eventRsvps;

          const attendingRsvps = eventRsvps.filter((r) => r.attending);
          const totalAttending = attendingRsvps.reduce(
            (sum, r) => sum + (r.attendingCount > 0 ? r.attendingCount : 1),
            0
          );

          const byFamily = attendingRsvps.reduce((acc, r) => {
            const familyKey = r.email || r.name || "Unknown";
            acc[familyKey] =
              (acc[familyKey] || 0) +
              (r.attendingCount > 0 ? r.attendingCount : 1);
            return acc;
          }, {});

          statsMap[event._id] = { totalAttending, byFamily };
        }

        setRsvps(allRsvps);
        setRsvpStats(statsMap);
      } catch (err) {
        console.error("Error loading events:", err);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await deleteEvent(id, token);
      setEvents(events.filter((e) => e._id !== id));
    } catch (err) {
      console.error("Error deleting event:", err);
    }
  };

  const handleShare = (id) => {
    const url = `${window.location.origin}/event/${id}`;
    navigator.clipboard.writeText(url);
    alert("✅ Event link copied to clipboard!");
  };

  const handleWhatsAppShare = (event) => {
    const url = `${window.location.origin}/event/${event._id}`;
    const message = `You're invited! 🎉

Event: ${event.title}
Date: ${new Date(event.date).toLocaleDateString()}
Location: ${event.location || "N/A"}

Tap here to view: ${url}`;

    const encodedMsg = encodeURIComponent(message);
    const waLink = `https://wa.me/?text=${encodedMsg}`;
    window.open(waLink, "_blank");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="dashboard-container">
      <h2>My Events</h2>
      <Link to="/create-event" className="create-btn">
        + Create New Event
      </Link>

      <div className="dashboard-grid">
        {events.map((event) => {
          const stats = rsvpStats[event._id] || {
            totalAttending: 0,
            byFamily: {},
          };
          const eventRsvps = rsvps[event._id] || [];

          return (
            <div key={event._id} className="event-card">
              {/* Event Image */}
              {event.image ? (
                <img
                  src={event.image}
                  alt={event.title}
                  className="event-image"
                  loading="lazy"
                  style={{
                    width: "100%",
                    maxHeight: "200px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "10px",
                    transition: "opacity 0.3s ease-in-out",
                  }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/default-image.png"; // fallback
                  }}
                />
              ) : (
                <div className="no-image">No Image</div>
              )}

              {/* Basic Info */}
              <h3>{event.title}</h3>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(event.date).toLocaleDateString()}
              </p>
              <p>
                <strong>Location:</strong> {event.location}
              </p>
              <p>{event.description}</p>

              {/* Sub-events */}
              {event.subEvents?.length > 0 && (
                <div className="sub-events">
                  <h4>Sub-Events:</h4>
                  <ul>
                    {event.subEvents.map((sub, i) => (
                      <li key={i}>
                        <strong>{sub.title}</strong> —{" "}
                        {sub.date
                          ? new Date(sub.date).toLocaleDateString()
                          : "No date"}{" "}
                        at {sub.location || "N/A"}
                        <br />
                        {sub.description}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* RSVP Summary */}
              <div className="rsvp-summary">
                <h4>RSVP Summary:</h4>
                <p>
                  <strong>Total People Attending:</strong>{" "}
                  {stats.totalAttending}
                </p>
                <h5>By Family:</h5>
                <ul>
                  {Object.entries(stats.byFamily).map(([family, count]) => (
                    <li key={family}>
                      {family}: {count} person{count > 1 ? "s" : ""}
                    </li>
                  ))}
                </ul>
              </div>

              {/* RSVP List */}
              {eventRsvps.length > 0 && (
                <div className="rsvp-list">
                  <h4>RSVPs:</h4>
                  <ul>
                    {eventRsvps.map((rsvp) => (
                      <li key={rsvp._id}>
                        {rsvp.name || "Anonymous"} —{" "}
                        <strong>
                          {rsvp.attending ? "Attending" : "Not Attending"}
                        </strong>{" "}
                        ({rsvp.attendingCount > 0 ? rsvp.attendingCount : 1}{" "}
                        person
                        {rsvp.attendingCount > 1 ? "s" : ""})
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Buttons */}
              <div className="event-buttons">
                <button onClick={() => navigate(`/edit-event/${event._id}`)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(event._id)}>Delete</button>
                <button onClick={() => navigate(`/event/${event._id}`)}>
                  View
                </button>
                <button onClick={() => handleShare(event._id)}>Share</button>
                <button onClick={() => handleWhatsAppShare(event)}>
                  {" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    class="bi bi-whatsapp"
                    viewBox="0 0 16 16"
                  >
                    <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
                  </svg>
                  WhatsApp
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Dashboard;
