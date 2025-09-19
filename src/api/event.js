import axios from 'axios';

const API_URL = 'https://eventsathi-backend.onrender.com/api/events';

/**
 * CREATE EVENT
 */
export const createEvent = async (eventData, token) => {
  const formData = new FormData();

  // Append main event fields
  formData.append("title", eventData.title);
  formData.append("description", eventData.description);
  formData.append("date", eventData.date);
  formData.append("time", eventData.time);
  formData.append("location", eventData.location);
  formData.append("category", eventData.category);
  formData.append("isPublic", eventData.isPublic);

  // NEW: UPI ID and QR Code
  if (eventData.upiId) {
    formData.append("upiId", eventData.upiId);
  }

  if (eventData.qrCode) {
    formData.append("qrCode", eventData.qrCode);
  }

  if (eventData.image) {
    formData.append("image", eventData.image);
  }

  // Append subEvents
  if (eventData.subEvents && eventData.subEvents.length > 0) {
    eventData.subEvents.forEach((subEvent, index) => {
      formData.append(`subEvents[${index}][title]`, subEvent.title || "");
      formData.append(`subEvents[${index}][description]`, subEvent.description || "");
      formData.append(`subEvents[${index}][date]`, subEvent.date || "");
      formData.append(`subEvents[${index}][time]`, subEvent.time || "");
      formData.append(`subEvents[${index}][location]`, subEvent.location || "");
      formData.append(`subEvents[${index}][theme]`, subEvent.theme || "");
      if (subEvent.image) {
        formData.append(`subEvents[${index}][image]`, subEvent.image);
      }
    });
  }

  const res = await axios.post(API_URL, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

/**
 * FETCH ALL EVENTS FOR USER
 */
export const fetchUserEvents = async (token) => {
  const res = await axios.get(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

/**
 * FETCH SINGLE EVENT BY ID
 */
export const fetchEventById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

/**
 * UPDATE EVENT
 */
export const updateEvent = async (id, eventData, token) => {
  const formData = new FormData();

  // Append main event fields
  formData.append("title", eventData.title);
  formData.append("description", eventData.description);
  formData.append("date", eventData.date);
  formData.append("time", eventData.time);
  formData.append("location", eventData.location);
  formData.append("category", eventData.category);
  formData.append("isPublic", eventData.isPublic);

  // NEW: UPI ID and QR Code
  if (eventData.upiId) {
    formData.append("upiId", eventData.upiId);
  }

  if (eventData.qrCode) {
    formData.append("qrCode", eventData.qrCode);
  }

  if (eventData.image) {
    formData.append("image", eventData.image);
  }

  // Append subEvents
  if (eventData.subEvents && eventData.subEvents.length > 0) {
    eventData.subEvents.forEach((subEvent, index) => {
      formData.append(`subEvents[${index}][title]`, subEvent.title || "");
      formData.append(`subEvents[${index}][description]`, subEvent.description || "");
      formData.append(`subEvents[${index}][date]`, subEvent.date || "");
      formData.append(`subEvents[${index}][time]`, subEvent.time || "");
      formData.append(`subEvents[${index}][location]`, subEvent.location || "");
      formData.append(`subEvents[${index}][theme]`, subEvent.theme || "");
      if (subEvent.image) {
        formData.append(`subEvents[${index}][image]`, subEvent.image);
      }
    });
  }

  const res = await axios.put(`${API_URL}/${id}`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

/**
 * DELETE EVENT
 */
export const deleteEvent = async (id, token) => {
  const res = await axios.delete(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};
