import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function GoogleAuthSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = new URLSearchParams(location.search).get("token");

    if (token) {
      console.log("✅ Token received:", token);
      localStorage.setItem("token", token);
      navigate("/dashboard");
    } else {
      console.error("❌ No token found in URL.");
      alert("Google login failed. No token received.");
      navigate("/login");
    }
  }, [location, navigate]);

  return <div>Signing you in with Google...</div>;
}

export default GoogleAuthSuccess;
