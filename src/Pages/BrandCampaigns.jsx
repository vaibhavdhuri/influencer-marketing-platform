import React, { useEffect, useState } from "react";
import axios from "axios";
import "./BrandCampaigns.css";

const BrandCampaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://https://influencer-connect-api.onrender.com/api/campaigns/my-campaigns", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setCampaigns(res.data))
      .catch((err) => console.error("Error fetching campaigns:", err));
  }, [token]);

  // ✅ APPROVE
  const handleApprove = async (campaignId, influencerId) => {
    try {
      await axios.patch(
        `http://https://influencer-connect-api.onrender.com/api/campaigns/${campaignId}/applicants/${influencerId}`,
        { status: "approved" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      updateStatus(campaignId, influencerId, "approved");
    } catch (err) {
      console.error("❌ Error approving applicant:", err);
    }
  };

  // ❌ REJECT
  const handleReject = async (campaignId, influencerId) => {
    try {
      await axios.patch(
        `http://https://influencer-connect-api.onrender.com/api/campaigns/${campaignId}/applicants/${influencerId}`,
        { status: "rejected" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      updateStatus(campaignId, influencerId, "rejected");
    } catch (err) {
      console.error("❌ Error rejecting applicant:", err);
    }
  };

  // 🔄 Update UI
  const updateStatus = (campaignId, influencerId, status) => {
    setCampaigns((prev) =>
      prev.map((c) =>
        c._id === campaignId
          ? {
              ...c,
              applicants: c.applicants.map((a) =>
                a.influencerId._id === influencerId
                  ? { ...a, status }
                  : a
              ),
            }
          : c
      )
    );
  };

  return (
    <div className="brand-campaigns-page">
      <h1>My Campaigns & Applicants</h1>

      <div className="campaigns-container">
        {campaigns.length === 0 ? (
          <p style={{ color: "#ccc", textAlign: "center" }}>
            No campaigns found yet.
          </p>
        ) : (
          campaigns.map((c) => (
            <div key={c._id} className="brand-campaign-card">
              <h2>{c.title}</h2>
              <p>{c.description}</p>

              <p>
                <strong>Budget:</strong> ₹{c.budget}
              </p>

              <div className="applicants-section">
                <h4>Applicants:</h4>

                {c.applicants?.length ? (
                  c.applicants.map((a) => (
                    <div key={a._id} className="applicant-card">
                      <div>
                        <span>{a.influencerId?.name}</span>
                        <p style={{ fontSize: "12px", color: "#aaa" }}>
                          Status: {a.status}
                        </p>
                      </div>

                      <div className="applicant-actions">
                        {a.status === "pending" && (
                          <>
                            <button
                              className="approve-btn"
                              onClick={() =>
                                handleApprove(c._id, a.influencerId._id)
                              }
                            >
                              Approve
                            </button>

                            <button
                              className="reject-btn"
                              onClick={() =>
                                handleReject(c._id, a.influencerId._id)
                              }
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {a.status === "approved" && (
                          <span style={{ color: "#22c55e", fontWeight: "bold" }}>
                            APPROVED
                          </span>
                        )}

                        {a.status === "rejected" && (
                          <span style={{ color: "#ef4444", fontWeight: "bold" }}>
                            REJECTED
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="no-applicants">No applicants yet.</p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default BrandCampaigns;
