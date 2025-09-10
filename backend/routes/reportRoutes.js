import express from "express";
import Report from "../models/Report.js";
import multer from "multer";
import path from "path";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"), // save in backend/uploads
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname), // unique filename
});
const upload = multer({ storage });

/**
 * Create a new report
 */
router.post("/", upload.array("evidenceFiles", 5), async (req, res) => {
  try {
    const person = JSON.parse(req.body.person || "{}");

    const report = new Report({
      type: req.body.type,
      location: req.body.location,
      status: req.body.status || "Open",
      person,
      evidenceFiles: req.files ? req.files.map((f) => f.filename) : [],
    });

    await report.save();
    res.status(201).json(report);
  } catch (err) {
    console.error("❌ Error saving report:", err);
    res.status(500).json({ error: err.message });
  }
});


/**
 * Get all reports
 */
router.get("/", async (req, res) => {
  try {
    const reports = await Report.find();
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Get stats
 */
router.get("/stats", async (req, res) => {
  try {
    const totalEvents = await Report.countDocuments();
    const seriousEvents = await Report.countDocuments({ type: "Robbery" });
    res.json({ totalEvents, seriousEvents });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * Search reports by clothing
 */
// Search reports by name, clothing, or location
router.get("/search", async (req, res) => {
  try {
    const q = req.query.q;
    if (!q) return res.json([]);

    // case-insensitive search across multiple fields
    const results = await Report.find({
      $or: [
        { "person.name": { $regex: q, $options: "i" } },
        { "person.clothing": { $regex: q, $options: "i" } },
        { location: { $regex: q, $options: "i" } }
      ]
    });

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single report by ID
router.get("/:id", async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default router;
