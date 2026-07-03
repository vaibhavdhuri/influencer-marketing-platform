import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    budget: { type: Number, required: true },
    brandId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    applicants: [
      {
        influencerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        status: { type: String, default: "pending" },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Campaign", campaignSchema);
