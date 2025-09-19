import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./EditEvent.css";

const EditEventPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    theme: "Celebration",
    isPublic: true,
    upiId: "", // ✅ Add UPI field
  });

  const [image, setImage] = useState(null);
  const [qrCode, setQrCode] = useState(null); // ✅ New QR upload
  const [existingImageUrl, setExistingImageUrl] = useState("");
  const [existingQrUrl, setExistingQrUrl] = useState(""); // ✅ For QR preview

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`https://eventsathi-backend.onrender.com/api/events/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const event = res.data;

        setEventData({
          title: event.title || "",
          description: event.description || "",
          date: event.date ? event.date.split("T")[0] : "",
          time: event.time || "",
          location: event.location || "",
          theme: event.theme || "Celebration",
          isPublic: event.isPublic ?? true,
          upiId: event.upiId || "", // ✅ Set UPI ID
        });

        if (event.image) {
          setExistingImageUrl(event.image);
        }

        if (event.qrCode) {
          setExistingQrUrl(event.qrCode);
        }

      } catch (err) {
        console.error("Error fetching event:", err);
        alert("Failed to fetch event.");
      }
    };
    fetchEvent();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEventData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      Object.entries(eventData).forEach(([key, val]) => {
        formData.append(key, val);
      });

      if (image) formData.append("image", image);
      if (qrCode) formData.append("qrCode", qrCode); // ✅ append new QR code

      await axios.put(`https://eventsathi-backend.onrender.com/api/events/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Event updated successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error("Event update failed:", err);
      alert("Update failed.");
    }
  };

  return (
    <div className="edit-event-page">
      <form className="edit-event-form" onSubmit={handleSubmit}>
        <h2>Edit Your Event</h2>

        <input
          type="text"
          name="title"
          placeholder="Event Title"
          value={eventData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={eventData.description}
          onChange={handleChange}
          required
        />

        <div className="date-time-group">
          <input
            type="date"
            name="date"
            value={eventData.date}
            onChange={handleChange}
            required
          />
          <input
            type="time"
            name="time"
            value={eventData.time}
            onChange={handleChange}
            required
          />
        </div>

        <input
          type="text"
          name="location"
          placeholder="Event Location"
          value={eventData.location}
          onChange={handleChange}
          required
        />

        <select name="theme" value={eventData.theme} onChange={handleChange}>
          <option value="Celebration">Celebration</option>
          <option value="Corporate">Corporate</option>
          <option value="Traditional">Traditional</option>
          <option value="Others">Others</option>
        </select>

        <input
          type="text"
          name="upiId"
          placeholder="UPI ID (Optional)"
          value={eventData.upiId}
          onChange={handleChange}
        />

        {/* Main Event Image */}
        <div className="form-group">
          <label>Current Event Image:</label>
          {existingImageUrl ? (
            <img src={existingImageUrl} alt="Event" className="preview-image" />
          ) : (
            <p>No event image</p>
          )}
        </div>

        <div className="form-group">
          <label>Upload New Event Image:</label>
          <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        </div>

        {/* QR Code Image */}
        <div className="form-group">
          <label>Current QR Code Image:</label>
          {existingQrUrl ? (
            <img src={existingQrUrl} alt="QR Code" className="preview-image" />
          ) : (
            <p>No QR code uploaded</p>
          )}
        </div>

        <div className="form-group">
          <label>Upload New QR Code Image:</label>
          <input type="file" onChange={(e) => setQrCode(e.target.files[0])} />
        </div>

        <div className="form-group checkbox">
          <input
            type="checkbox"
            name="isPublic"
            checked={eventData.isPublic}
            onChange={handleChange}
          />
          <label>Make this event public</label>
        </div>

        <button type="submit">Update Event</button>
      </form>
    </div>
  );
};

export default EditEventPage;
