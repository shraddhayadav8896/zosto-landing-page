const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Lead = require("./models/Lead");

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// Test API
app.get("/", (req, res) => {
  res.send("Zosto Lead API is running");
});

// Submit Lead
app.post("/api/leads", async (req, res) => {
  try {
    const {
      name,
      companyName,
      phone,
      email,
      companyLength,
      service,
      requirement,
      timeline
    } = req.body;

    if (
      !name ||
      !companyName ||
      !phone ||
      !email ||
      !companyLength ||
      !service
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    const newLead = await Lead.create({
      name,
      companyName,
      phone,
      email,
      companyLength,
      service,
      requirement,
      timeline
    });

    return res.status(201).json({
      success: true,
      message: "Lead submitted successfully",
      lead: newLead
    });

  } catch (error) {
    console.error("Lead Submission Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error. Please try again."
    });
  }
});
// Get All Leads
app.get("/api/leads", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: leads.length,
      leads: leads
    });

  } catch (error) {
    console.error("Fetch Leads Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch leads"
    });
  }
});
// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(process.env.PORT || 5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((error) => {
    console.error("MongoDB Connection Error:", error.message);
  });