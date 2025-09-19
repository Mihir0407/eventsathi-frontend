import React, { useState } from "react";
import { createEvent } from "../api/event";
import { useNavigate } from "react-router-dom";
import "./CreateEvent.css";

function CreateEvent() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    category: "Celebration",
    isPublic: true,
    image: null,
    upiId: "",
    qrCode: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [qrPreview, setQrPreview] = useState(null);
  const [subEvents, setSubEvents] = useState([]);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "file") {
      const file = files[0];
      if (name === "qrCode") {
        setForm((prev) => ({ ...prev, qrCode: file || null }));
        setQrPreview(file ? URL.createObjectURL(file) : null);
      } else {
        setForm((prev) => ({ ...prev, image: file || null }));
        setImagePreview(file ? URL.createObjectURL(file) : null);
      }
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubEventChange = (index, e) => {
    const { name, value, type, files } = e.target || {};
    setSubEvents((prev) => {
      const updated = [...prev];
      if (type === "file") {
        const file = files[0];
        updated[index][name] = file || null;
        updated[index].imagePreview = file ? URL.createObjectURL(file) : null;
      } else {
        updated[index][name] = value;
      }
      return updated;
    });
  };

  const addSubEvent = () => {
    setSubEvents((prev) => [
      ...prev,
      {
        title: "",
        theme: "",
        description: "",
        date: "",
        time: "",
        location: "",
        image: null,
        imagePreview: null,
      },
    ]);
  };

  const removeSubEvent = (index) => {
    setSubEvents((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.date || !form.time || !form.location) {
      alert("Please fill all required fields.");
      return;
    }

    // UPI ID validation (optional)
    if (form.upiId.trim()) {
      const upiRegex = /^[\w.-]+@[\w.-]+$/;
      if (!upiRegex.test(form.upiId.trim())) {
        alert("Invalid UPI ID format. Use something like yourname@bank");
        return;
      }
    }

    const filteredSubEvents = subEvents
      .filter(
        (se) =>
          se.title.trim() ||
          se.theme.trim() ||
          se.description.trim() ||
          se.date ||
          se.time ||
          se.location.trim()
      )
      .map((se) => ({
        title: se.title || "",
        theme: se.theme || "",
        description: se.description || "",
        date: se.date || null,
        time: se.time || "",
        location: se.location || "",
        image: se.image || null,
      }));

    const eventData = {
      ...form,
      subEvents: filteredSubEvents,
    };

    console.log("[FRONTEND] Submitting eventData:", eventData);

    const token = localStorage.getItem("token");

   try {
  await createEvent(eventData, token);
  alert("Event created successfully!");
  navigate("/dashboard");
} catch (error) {
  console.error("[FRONTEND] Error creating event:", error);

  const backendMessage =
    error.response?.data?.message ||
    error.response?.data?.error ||
    "Failed to create event";

  alert(`Error: ${backendMessage}`);
}};


  return (
    <div className="create-event-container">
      <h2>Create New Event</h2>
      <form onSubmit={handleSubmit} className="event-form">
        <input
          type="text"
          name="title"
          placeholder="Event Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        ></textarea>

        <div className="form-row">
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            required
          />
        </div>

        <input
          type="text"
          name="location"
          placeholder="Event Location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <select name="category" value={form.category} onChange={handleChange}>
          <option value="Celebration">Celebration</option>
          <option value="Marriage">Marriage</option>
          <option value="Festival">Festival</option>
          <option value="Gathering">Gathering</option>
          <option value="Meeting">Meeting</option>
          <option value="Conference">Conference</option>
          <option value="Workshop">Workshop</option>
        </select>

        <label className="image-label">
          Event Image (Optional):
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
          />
        </label>
        {imagePreview && (
          <img src={imagePreview} alt="Preview" className="image-preview" />
        )}

        <label className="upi-label">
          Enter your UPI ID for gifting (optional):
          <input
            type="text"
            name="upiId"
            placeholder="e.g., yourname@upi"
            value={form.upiId}
            onChange={handleChange}
          />
        </label>

        <label className="image-label">
          Upload QR Code for Gifting (optional):
          <input
            type="file"
            name="qrCode"
            accept="image/*"
            onChange={handleChange}
          />
        </label>

        {qrPreview && (
          <img src={qrPreview} alt="QR Preview" className="image-preview" />
        )}

        <div className="checkbox-inline">
          <input
            type="checkbox"
            name="isPublic"
            checked={form.isPublic}
            onChange={handleChange}
            id="public-checkbox"
          />
          <label htmlFor="public-checkbox">Make event publicly shareable</label>
        </div>

        {subEvents.map((sub, i) => (
          <div key={i} className="sub-event">
            <h4>Sub Event #{i + 1}</h4>
            <input
              type="text"
              name="title"
              placeholder="Sub Event Title"
              value={sub.title}
              onChange={(e) => handleSubEventChange(i, e)}
            />
            <input
              type="text"
              name="theme"
              placeholder="Theme (Optional)"
              value={sub.theme}
              onChange={(e) => handleSubEventChange(i, e)}
            />
            <textarea
              name="description"
              placeholder="Description"
              value={sub.description}
              onChange={(e) => handleSubEventChange(i, e)}
            ></textarea>
            <div className="form-row">
              <input
                type="date"
                name="date"
                value={sub.date}
                onChange={(e) => handleSubEventChange(i, e)}
              />
              <input
                type="time"
                name="time"
                value={sub.time}
                onChange={(e) => handleSubEventChange(i, e)}
              />
            </div>
            <input
              type="text"
              name="location"
              placeholder="Sub Event Location"
              value={sub.location}
              onChange={(e) => handleSubEventChange(i, e)}
            />
            <label className="image-label">
              Sub Event Image (Optional):
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={(e) => handleSubEventChange(i, e)}
              />
            </label>
            {sub.imagePreview && (
              <img
                src={sub.imagePreview}
                alt="Sub Preview"
                className="image-preview"
              />
            )}
            <button
              type="button"
              onClick={() => removeSubEvent(i)}
              className="remove-button"
            >
              Remove Sub Event
            </button>
          </div>
        ))}

        <button type="button" onClick={addSubEvent} className="add-button">
          + Add Sub Event
        </button>

        <div className="button-row">
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="cancel-button"
          >
            Cancel
          </button>
          <button type="submit" className="submit-button">
            Create Event
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateEvent;
