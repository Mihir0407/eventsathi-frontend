import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Dashboard from "./pages/Dashboard";
import CreateEvent from "./pages/CreateEvent";
import EventPage from "./pages/EventPage";
import EditEvent from "./pages/EditEvent";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsPage from "./pages/TermsAndConditions";
import RefundPolicyPage from "./pages/RefundPolicyPage";
import FeaturesPage from "./pages/FeaturesPage";
import PricingPage from "./pages/PricingPage";
import HelpCenterPage from "./pages/HelpCenterPage";
import BlogPage from "./pages/BlogPage";
import AboutPage from "./pages/AboutPage";
import FeedbackList from "./pages/FeedbackList";
import GoogleAuthSuccess from "./pages/GoogleAuthSuccess"; // Google OAuth handler
import Account from "./components/Account";

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Layout routes */}
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="create-event" element={<CreateEvent />} />
          <Route path="event/:id" element={<EventPage />} />
          <Route path="edit-event/:id" element={<EditEvent />} />

          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms-and-conditions" element={<TermsPage />} />
          <Route path="refund-policy" element={<RefundPolicyPage />} />
          <Route path="features" element={<FeaturesPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="help-center" element={<HelpCenterPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="admin/feedback" element={<FeedbackList />} />
          <Route path="/account" element={<Account />} />
        </Route>

        {/* Auth routes without layout */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/google-auth-success" element={<GoogleAuthSuccess />} />
      </Routes>
    </Router>
  );
}

export default App;


