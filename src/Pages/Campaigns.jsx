import React, { useState, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import "./Campaigns.css";

const socket = io("http://https://influencer-connect-api.onrender.com");

const Campaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [appliedIds, setAppliedIds] = useState([]);
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // 📥 Load campaigns
  const fetchCampaigns = async () => {
    try {
      const res = await axios.get("http://https://influencer-connect-api.onrender.com/api/campaigns");
      setCampaigns(res.data);
    } catch (err) {
      console.error("❌ Error loading campaigns:", err);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  // 🏗️ Create campaign
  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://https://influencer-connect-api.onrender.com/api/campaigns",
        { title, description, budget },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("✅ Campaign created successfully!");
      setTitle("");
      setDescription("");
      setBudget("");
      fetchCampaigns();
    } catch (err) {
      setMessage(err.response?.data?.message || "Error creating campaign");
    }

    setTimeout(() => setMessage(""), 2500);
  };

  // 🧡 Apply campaign
  const handleApply = async (id) => {
    if (appliedIds.includes(id)) return;

    try {
      const res = await axios.post(
        `http://https://influencer-connect-api.onrender.com/api/campaigns/${id}/apply`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage(res.data.message);
      setAppliedIds((prev) => [...prev, id]);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error applying");
    }

    setTimeout(() => setMessage(""), 2500);
  };

  // 👀 View applicants
  const viewApplicants = async (campaignId) => {
    try {
      const res = await axios.get(
        "http://https://influencer-connect-api.onrender.com/api/campaigns/my-campaigns",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const campaign = res.data.find((c) => c._id === campaignId);
      if (campaign) setSelectedCampaign(campaign);
    } catch (err) {
      console.error("❌ Error fetching applicants:", err);
    }
  };

  // ✅ Approve / Reject
  const updateApplicantStatus = async (campaignId, influencerId, status) => {
    try {
      const res = await axios.patch(
        `http://https://influencer-connect-api.onrender.com/api/campaigns/${campaignId}/applicants/${influencerId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage(res.data.message);

      const notificationContent =
        status === "approved"
          ? "🎉 Your campaign application has been approved!"
          : "❌ Your campaign application has been rejected.";

      const messageData = {
        sender: user.id,
        receiver: influencerId,
        content: notificationContent,
        roomId: [user.id, influencerId].sort().join("_"),
        createdAt: new Date(),
      };

      socket.emit("sendMessage", messageData);

      await axios.post(
        "http://https://influencer-connect-api.onrender.com/api/messages/notify",
        {
          receiver: influencerId,
          content: notificationContent,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // update UI instantly
      setSelectedCampaign((prev) => ({
        ...prev,
        applicants: prev.applicants.map((a) =>
          a.influencerId._id === influencerId ? { ...a, status } : a
        ),
      }));
    } catch (err) {
      console.error("❌ Error updating status:", err);
      setMessage("Error updating application");
    }

    setTimeout(() => setMessage(""), 2500);
  };

  const closePopup = () => setSelectedCampaign(null);

  return (
    <div className="campaigns-page">
      <h1>📢 Campaigns</h1>

      {message && <div className="popup-message">{message}</div>}

      {/* Brand create campaign */}
      {user?.role === "brand" && (
        <form className="campaign-form" onSubmit={handleCreate}>
          <h2>Create a New Campaign</h2>

          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            required
          />

          <button type="submit">Create Campaign</button>
        </form>
      )}

      {/* Campaign list */}
      <div className="campaign-list">
        <h2>Available Campaigns</h2>

        {campaigns.length === 0 ? (
          <p style={{ textAlign: "center", color: "#ccc" }}>
            No campaigns available yet.
          </p>
        ) : (
          campaigns.map((c) => (
            <div key={c._id} className="campaign-card">
              <span
                className={`role-badge ${
                  user?.role === "brand" ? "brand-badge" : "available-badge"
                }`}
              >
                {user?.role === "brand" ? "Your Campaign" : "Available"}
              </span>

              <h3>{c.title}</h3>
              <p>{c.description}</p>

              <p>
                <strong>Budget:</strong>{" "}
                ₹{Number(c.budget).toLocaleString("en-IN")}
              </p>
              <p>
                   👥 Applicants: {c.applicants?.length || 0}
              </p>
              <p>
                <em>Brand:</em> {c.brandId?.name || "Unknown"}
              </p>

              {user?.role === "influencer" && (
                <button
                  className="action-btn"
                  disabled={appliedIds.includes(c._id)}
                  onClick={() => handleApply(c._id)}
                >
                  {appliedIds.includes(c._id)
                    ? "✅ Applied"
                    : "Join Campaign"}
                </button>
              )}

              {user?.role === "brand" && (
                <button
                  className="action-btn"
                  onClick={() => viewApplicants(c._id)}
                >
                  View Applicants
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {/* Applicants popup */}
      {selectedCampaign && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-modal" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedCampaign.title} — Applicants</h2>

            {selectedCampaign.applicants.length === 0 ? (
              <p>No applicants yet.</p>
            ) : (
              <ul>
                {selectedCampaign.applicants.map((a) => (
                  <li key={a._id}>
                    <div>
                      <strong>{a.influencerId?.name}</strong> —{" "}
                      {a.influencerId?.email}
                    </div>

                    <div className="applicant-actions">
                      <span className={`status-label status-${a.status}`}>
                        {a.status}
                      </span>

                      {a.status === "pending" && (
                        <>
                          <button
                            className="approve-btn"
                            onClick={() =>
                              updateApplicantStatus(
                                selectedCampaign._id,
                                a.influencerId._id,
                                "approved"
                              )
                            }
                          >
                            Approve
                          </button>

                          <button
                            className="reject-btn"
                            onClick={() =>
                              updateApplicantStatus(
                                selectedCampaign._id,
                                a.influencerId._id,
                                "rejected"
                              )
                            }
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <button className="close-btn" onClick={closePopup}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Campaigns;