import React, { useState, useRef } from "react";
import { signup, sendOtp, verifyOtp } from "../api/auth";
import { useNavigate } from "react-router-dom";
import googleLogo from "../assets/googlelogo.jpg";
import { Button } from "react-bootstrap";

const SignupPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    otp: "",
  });

  const [message, setMessage] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const messageRef = useRef(null);
  const navigate = useNavigate();

  const scrollToMessage = () => {
    messageRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isPasswordStrong = (password) => {
    return /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
  };

  const handleSendOtp = async () => {
    if (!form.email.trim()) {
      setMessage("📧 Please enter your email.");
      scrollToMessage();
      return;
    }

    try {
      setLoading(true);
      await sendOtp(form.email); // now sending to email
      setOtpSent(true);
      setMessage("✅ OTP sent to your email!");
    } catch (error) {
      setMessage(error?.message || "❌ Failed to send OTP.");
    } finally {
      setLoading(false);
      scrollToMessage();
    }
  };

  const handleVerifyOtp = async () => {
    if (!form.otp.trim()) {
      setMessage("🔐 Please enter the OTP.");
      scrollToMessage();
      return;
    }

    try {
      setLoading(true);
      await verifyOtp(form.email, form.otp); // now verifying email
      setOtpVerified(true);
      setMessage("✅ OTP verified successfully!");
    } catch (error) {
      setMessage(error?.message || "❌ Invalid OTP.");
    } finally {
      setLoading(false);
      scrollToMessage();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      setMessage("❗ Please fill in all required fields.");
      scrollToMessage();
      return;
    }

    if (!isPasswordStrong(form.password)) {
      setMessage(
        "🔒 Password must be 8+ characters with 1 uppercase & 1 number."
      );
      scrollToMessage();
      return;
    }

    if (!otpVerified) {
      setMessage("🔐 Please verify your email first.");
      scrollToMessage();
      return;
    }

    if (!agreedToTerms) {
      setMessage("📋 You must agree to the Terms and Conditions.");
      scrollToMessage();
      return;
    }

    try {
      setLoading(true);
      await signup(form.name, form.email, form.password, "", agreedToTerms); // phone is empty
      setMessage("🎉 Signup successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      setMessage(error?.message || "❌ Signup failed.");
    } finally {
      setLoading(false);
      scrollToMessage();
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-pink-400 to-orange-400">
      <Button
        variant="light"
        onClick={() => navigate("/")}
        className="rounded-circle p-3 shadow"
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          width: "50px",
          height: "50px",
          fontWeight: "bold",
          fontSize: "1.2rem",
          color: "#f75990",
        }}
      >
        ←
      </Button>
      <div className="auth-container bg-white p-8 rounded shadow w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-pink-500">
          Create Your Account
        </h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded p-2 mb-3"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded p-2 mb-3"
            disabled={otpSent}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password (min 8 chars, 1 uppercase, 1 number)"
            value={form.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded p-2 mb-3"
            required
          />

          {!otpSent ? (
            <button
              type="button"
              onClick={handleSendOtp}
              disabled={loading}
              className="w-full bg-pink-500 text-white py-2 rounded mb-3"
            >
              {loading ? "Sending OTP..." : "Send Email OTP"}
            </button>
          ) : !otpVerified ? (
            <>
              <input
                type="text"
                name="otp"
                placeholder="Enter OTP"
                value={form.otp}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 mb-3"
                required
              />
              <button
                type="button"
                onClick={handleVerifyOtp}
                disabled={loading}
                className="w-full bg-green-500 text-white py-2 rounded mb-3"
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
            </>
          ) : (
            <p className="text-green-600 mb-3">✅ Email Verified</p>
          )}

          <div className="flex items-center gap-2 mb-4">
            <input
              type="checkbox"
              id="terms"
              checked={agreedToTerms}
              onChange={() => setAgreedToTerms(!agreedToTerms)}
              className="mt-1"
              required
            />
            <label htmlFor="terms" className="text-sm text-gray-700">
              I agree to the{" "}
              <a
                href="/terms-and-conditions"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-600 underline"
              >
                Terms and Conditions
              </a>
            </label>
          </div>

          <button
            type="submit"
            disabled={!otpVerified || !agreedToTerms || loading}
            className="w-full bg-pink-500 text-white py-2 rounded"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="text-center mt-4">
          <span style={{ color: "#999" }}>or</span>
        </div>

        <button
          type="button"
          onClick={() => {
            window.location.href = "https://eventsathi-backend.onrender.com/api/auth/google";
          }}
          className="w-full mt-3 py-2 rounded shadow-sm flex items-center justify-center border border-gray-300 font-semibold text-gray-700"
        >
          <img
            src={googleLogo}
            alt="Google logo"
            style={{ width: "20px", marginRight: "8px" }}
          />
          Sign up with Google
        </button>

        {message && (
          <p ref={messageRef} className="mt-4 text-center text-sm text-red-600">
            {message}
          </p>
        )}

        <p
          className="mt-4 text-center text-pink-600 cursor-pointer"
          onClick={() => navigate("/login")}
        >
          Already have an account? Log In
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
