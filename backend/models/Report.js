import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  type: { type: String, required: true },
  description: String,
person: {
  name: { type: String, default: "Unknown" },   // ✅ Optional
  gender: String,
  build: String,
  clothing: String,
  behavior: [String],
  method: [String]
},
location: { type: String, default: "Superstore" }, // ✅ assign store name

  evidenceFiles: [String],
  value: Number,
  status: { type: String, default: "Open" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Report", reportSchema);
