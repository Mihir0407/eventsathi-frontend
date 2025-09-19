import axios from 'axios';

const RSVP_API_URL = 'https://eventsathi-backend.onrender.com/api/rsvps';

// Create a new RSVP with error handling and immutability
export const createRSVP = async (rsvpData) => {
  try {
    const dataToSend = {
      ...rsvpData,
      attendingCount:
        !rsvpData.attendingCount || rsvpData.attendingCount < 1
          ? 1
          : rsvpData.attendingCount,
    };
    const res = await axios.post(RSVP_API_URL, dataToSend);
    return res.data;
  } catch (error) {
    // Throw the backend error message or original error
    throw error.response?.data || error;
  }
};

// Fetch all RSVPs for an event with error handling
export const fetchRsvpsForEvent = async (eventId) => {
  try {
    const res = await axios.get(`${RSVP_API_URL}/${eventId}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Fetch RSVP summary with error handling
export const fetchRsvpSummary = async (eventId) => {
  try {
    const res = await axios.get(`${RSVP_API_URL}/summary/${eventId}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
