import axios from 'axios';

const API_URL = 'https://eventsathi-backend.onrender.com/api/feedback';

/**
 * Submit user feedback
 * @param {Object} feedbackData
 * @returns {Promise<Object>}
 */
export const submitFeedback = async (feedbackData) => {
  try {
    const res = await axios.post(API_URL, feedbackData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return res.data;
  } catch (err) {
    console.error("Submit feedback error:", err);
    throw err.response?.data || { message: 'Feedback submission failed.' };
  }
};

/**
 * Get all feedback (now public access)
 * @returns {Promise<Array>}
 */
export const getAllFeedback = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    console.error("Fetch feedback error:", err);
    throw err.response?.data || { message: 'Failed to fetch feedback.' };
  }
};
