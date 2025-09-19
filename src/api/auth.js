import axios from "axios";

const API_URL = "https://eventsathi-backend.onrender.com/api/auth";

const api = axios.create({
  baseURL: API_URL,
});

// Signup user
export const signup = async (name, email, password, phone, termsAccepted, phoneVerified = true) => {
  try {
    const res = await api.post("/signup", {
      name,
      email,
      password,
      phone,
      phoneVerified,
      termsAccepted,
    });
    return res.data;
  } catch (err) {
    handleApiError(err);
  }
};

// Login user
export const login = async (email, password) => {
  try {
    const res = await api.post("/login", { email, password });
    return res.data;
  } catch (err) {
    handleApiError(err);
  }
};

// Send OTP to email
export const sendOtp = async (email) => {
  try {
    const res = await api.post("/send-email-otp", { email });
    return res.data;
  } catch (err) {
    handleApiError(err);
  }
};

// Verify OTP using email
export const verifyOtp = async (email, otp) => {
  try {
    const res = await api.post("/verify-email-otp", { email, otp });
    return res.data;
  } catch (err) {
    handleApiError(err);
  }
};

// Error handler
function handleApiError(err) {
  const errorMsg = err?.response?.data?.message || err?.message || "Unknown API error";
  console.error("API Error:", errorMsg);
  throw new Error(errorMsg);
}
