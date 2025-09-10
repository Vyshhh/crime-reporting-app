import Report from "../models/Report.js";

export const createReport = async (req, res) => {
  try {
    const report = await Report.create(req.body);
    res.status(201).json(report);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getReports = async (req, res) => {
  try {
    const reports = await Report.find();
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getReportStats = async (req, res) => {
  try {
    const totalEvents = await Report.countDocuments();
    const seriousEvents = await Report.countDocuments({ type: "Serious" });
    res.json({ totalEvents, seriousEvents });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};