import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import VerifyOTP from "./Pages/VerifyOTP";

import Dashboard from "./Pages/Dashboard";
import Profile from "./Pages/Profile";
import Campaigns from "./Pages/Campaigns";
import AppliedCampaigns from "./Pages/AppliedCampaigns";

import Messages from "./Pages/Messages";
import InboxList from "./Pages/InboxList";
import ChatLayout from "./Pages/ChatLayout";

import BrandCampaigns from "./Pages/BrandCampaigns";
import BrandProfile from "./Pages/BrandProfile";
import InfluencerProfile from "./Pages/InfluencerProfile";

const App = () => {
  return (
    <div>
      <Header />

      <Routes>
        {/* 🌍 Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />

        {/* 🔐 Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/campaigns"
          element={
            <ProtectedRoute>
              <Campaigns />
            </ProtectedRoute>
          }
        />

        <Route
          path="/applied-campaigns"
          element={
            <ProtectedRoute>
              <AppliedCampaigns />
            </ProtectedRoute>
          }
        />

        <Route
          path="/messages"
          element={
            <ProtectedRoute>
              <Messages />
            </ProtectedRoute>
          }
        />

        <Route
          path="/inbox"
          element={
            <ProtectedRoute>
              <InboxList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <ChatLayout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/brand-campaigns"
          element={
            <ProtectedRoute>
              <BrandCampaigns />
            </ProtectedRoute>
          }
        />

        <Route
          path="/brand-profile"
          element={
            <ProtectedRoute>
              <BrandProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/influencer-profile"
          element={
            <ProtectedRoute>
              <InfluencerProfile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
};

export default App;