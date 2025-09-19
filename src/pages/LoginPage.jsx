import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Container, Card } from "react-bootstrap";
import axios from "axios";
import googleLogo from "../assets/googlelogo.jpg";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [useOtp, setUseOtp] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [consent, setConsent] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || (!useOtp && !password)) {
      alert("Please fill all required fields.");
      return;
    }

    if (!consent) {
      alert("Please accept Terms and Conditions to continue.");
      return;
    }

    try {
      setLoading(true);

      if (useOtp) {
        if (!otp) {
          alert("Please enter the OTP.");
          return;
        }

        // Verify OTP
        const res = await axios.post("https://eventsathi-backend.onrender.com/api/auth/verify-email-otp", { email, otp });
        const { token, user } = res.data;

        if (token) {
          localStorage.setItem("token", token);
          localStorage.setItem("userName", user.name);
          localStorage.setItem("userEmail", user.email);
          navigate("/dashboard");
        } else {
          alert("Login failed: No token received.");
        }
      } else {
        // Normal login
        const res = await axios.post("https://eventsathi-backend.onrender.com/api/auth/login", { email, password });
        const { token, user } = res.data;

        if (token) {
          localStorage.setItem("token", token);
          localStorage.setItem("userName", user.name);
          localStorage.setItem("userEmail", user.email);
          navigate("/dashboard");
        } else {
          alert("Login failed: No token received.");
        }
      }
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async () => {
    if (!email) {
      alert("Please enter your email to receive OTP.");
      return;
    }

    try {
      setLoading(true);
      await axios.post("https://eventsathi-backend.onrender.com/api/auth/send-email-otp", { email });
      setOtpSent(true);
      alert("OTP sent to your email.");
    } catch (error) {
      console.error(error);
      alert(error?.response?.data?.message || "Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    if (!consent) {
      alert("Please accept Terms and Conditions to continue with Google.");
      return;
    }
    window.location.href = "https://eventsathi-backend.onrender.com/api/auth/google";
  };

  const toggleOtpLogin = () => {
    setUseOtp(!useOtp);
    setOtp("");
    setPassword("");
    setOtpSent(false);
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "linear-gradient(135deg, #f75990, #fd8b63)" }}
    >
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

      <Container>
        <Card className="p-4 shadow" style={{ maxWidth: "400px", margin: "auto" }}>
          <Card.Body>
            <h2 className="text-center mb-4" style={{ color: "#f75990" }}>
              Login to EventSathi
            </h2>

            <Form onSubmit={handleLogin}>
              <Form.Group controlId="email" className="mb-3">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Form.Group>

              {!useOtp && (
                <Form.Group controlId="password" className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>
              )}

              {useOtp && (
                <>
                  <Button
                    variant="outline-secondary"
                    onClick={handleSendOtp}
                    className="mb-3"
                    disabled={loading || otpSent}
                  >
                    {otpSent ? "OTP Sent" : "Send OTP"}
                  </Button>

                  <Form.Group controlId="otp" className="mb-3">
                    <Form.Label>OTP</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                    />
                  </Form.Group>
                </>
              )}

              <Form.Group controlId="consent" className="mb-3">
                <Form.Check
                  type="checkbox"
                  label="I agree to the Terms & Conditions"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                />
              </Form.Group>

              <Button
                type="submit"
                disabled={loading}
                style={{
                  background: "#f75990",
                  borderColor: "#f75990",
                  width: "100%",
                }}
              >
                {loading ? "Logging in..." : useOtp ? "Verify OTP & Login" : "Login"}
              </Button>
            </Form>

            <div className="text-center mt-3">
              <span
                style={{
                  cursor: "pointer",
                  color: "#fd8b63",
                  fontWeight: "500",
                }}
                onClick={toggleOtpLogin}
              >
                {useOtp ? "Use password instead" : "Login with OTP"}
              </span>
            </div>

            <div className="text-center mt-3">
              <span style={{ color: "#999" }}>or</span>
            </div>

            <Button
              onClick={handleGoogleLogin}
              className="w-100 mt-3 d-flex align-items-center justify-content-center shadow-sm"
              style={{
                background: "#f75990",
                border: "none",
                color: "#fff",
                fontWeight: "500",
                borderRadius: "8px",
                padding: "10px",
                transition: "all 0.2s ease",
              }}
            >
              <img
                src={googleLogo}
                alt="Google"
                style={{ width: "20px", height: "20px", marginRight: "10px", background: "#fff", borderRadius: "50%" }}
              />
              <span>Sign in with Google</span>
            </Button>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}

export default LoginPage;
