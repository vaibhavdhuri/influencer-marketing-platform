import React, { useEffect, useState } from "react";
import axios from "axios";

const AppliedCampaigns = () => {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    const fetchApplied = async () => {
      try {
        const res = await axios.get(
          "http://https://influencer-connect-api.onrender.com/api/campaigns/applied",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        setCampaigns(res.data);
      } catch (err) {
        console.error("Error fetching applied campaigns:", err);
      }
    };

    fetchApplied();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h2 style={{ color: "orange", textAlign: "center" }}>
        📋 Applied Campaigns
      </h2>

      {campaigns.length === 0 ? (
        <p style={{ color: "white", textAlign: "center", marginTop: "40px" }}>
          You have not applied to any campaigns yet.
        </p>
      ) : (
        campaigns.map((c) => (
          <div
            key={c._id}
            style={{
              background: "#3c0a57",
              padding: "20px",
              margin: "20px auto",
              borderRadius: "10px",
              width: "60%",
              color: "white",
            }}
          >
            <h3 style={{ color: "orange" }}>{c.title}</h3>
            <p>{c.description}</p>
            <p>Budget:  ₹{c.budget}</p>

            <p>
              Status:{" "}
              {c.applicants?.find(
                (a) => a.influencerId === JSON.parse(localStorage.getItem("user")).id
              )?.status || "Pending"}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default AppliedCampaigns;