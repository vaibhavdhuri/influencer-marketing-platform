import express from "express";
import Campaign from "../models/Campaign.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ===================== CREATE NEW CAMPAIGN ===================== */
router.post("/", verifyToken, async (req, res) => {
  try {
    console.log("✅ Campaign create route hit!");
    console.log("User:", req.user);
    console.log("Body:", req.body);

    if (req.user.role !== "brand") {
      return res.status(403).json({ message: "Only brands can create campaigns" });
    }

    const { title, description, budget } = req.body;
    if (!title || !description || !budget) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newCampaign = new Campaign({
      title,
      description,
      budget,
      brandId: req.user.id,
    });

    await newCampaign.save();
    res.status(201).json({ message: "Campaign created successfully!", newCampaign });
  } catch (err) {
    console.error("❌ Error creating campaign:", err);
    res.status(500).json({ message: "Server error creating campaign" });
  }
});
/* ===================== GET APPLIED CAMPAIGNS (INFLUENCER) ===================== */
router.get("/applied", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "influencer") {
      return res.status(403).json({ message: "Only influencers can view applied campaigns" });
    }

    const campaigns = await Campaign.find({
      "applicants.influencerId": req.user.id,
    })
      .populate("brandId", "name email");

    res.status(200).json(campaigns);
  } catch (err) {
    console.error("❌ Error fetching applied campaigns:", err);
    res.status(500).json({ message: "Error fetching applied campaigns" });
  }
});
/* ===================== APPLY TO CAMPAIGN ===================== */
router.post("/:id/apply", verifyToken, async (req, res) => {
  try {
    console.log("🎯 Apply route hit!");
    console.log("User role:", req.user.role, "User ID:", req.user.id);

    if (req.user.role !== "influencer") {
      return res.status(403).json({ message: "Only influencers can apply" });
    }

    const campaign = await Campaign.findById(req.params.id);
    if (!campaign) {
      return res.status(404).json({ message: "Campaign not found" });
    }

    const alreadyApplied = campaign.applicants.some(
      (a) => a.influencerId?.toString() === req.user.id
    );

    if (alreadyApplied) {
      return res.status(400).json({ message: "You already applied to this campaign" });
    }

    campaign.applicants.push({ influencerId: req.user.id });
    await campaign.save();

    console.log("✅ Influencer applied successfully");
    res.status(200).json({ message: "Applied successfully!" });
  } catch (err) {
    console.error("❌ Error applying to campaign:", err);
    res.status(500).json({ message: "Server error applying to campaign" });
  }
});



/* ===================== GET ALL CAMPAIGNS ===================== */
router.get("/", async (req, res) => {
  try {
    const campaigns = await Campaign.find().populate("brandId", "name email");
    res.status(200).json(campaigns);
  } catch (err) {
    console.error("❌ Error fetching campaigns:", err);
    res.status(500).json({ message: "Error fetching campaigns" });
  }
});

/* ===================== GET APPLICANTS FOR A BRAND’S CAMPAIGNS ===================== */
router.get("/my-campaigns", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "brand") {
      return res.status(403).json({ message: "Only brands can view their campaigns" });
    }

    const campaigns = await Campaign.find({ brandId: req.user.id })
      .populate("applicants.influencerId", "name email")
      .populate("brandId", "name");

    res.status(200).json(campaigns);
  } catch (err) {
    console.error("❌ Error fetching brand campaigns:", err);
    res.status(500).json({ message: "Error fetching campaigns" });
  }
});


/* ===================== UPDATE APPLICATION STATUS ===================== */
router.patch("/:campaignId/applicants/:influencerId", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "brand") {
      return res.status(403).json({ message: "Only brands can manage applicants" });
    }

    const { campaignId, influencerId } = req.params;
    const { status } = req.body; // "approved" or "rejected"

    const campaign = await Campaign.findById(campaignId);
    if (!campaign) return res.status(404).json({ message: "Campaign not found" });

    const applicant = campaign.applicants.find(
      (a) => a.influencerId.toString() === influencerId
    );

    if (!applicant)
      return res.status(404).json({ message: "Influencer not found in applicants" });

    applicant.status = status;
    await campaign.save();

    res.status(200).json({ message: `Application ${status}` });
  } catch (err) {
    console.error("❌ Error updating application:", err);
    res.status(500).json({ message: "Error updating application" });
  }
});

export default router;
