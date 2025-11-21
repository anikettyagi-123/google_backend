import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import cors from "cors";

console.log("Server starting...");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 10000;
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

// -------------------------------------------
// 🔥 ROUTE 1: Reverse Geocoding (lat,lng → address)
// -------------------------------------------
app.get("/reverse", async (req, res) => {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ error: "Missing lat or lng" });
    }

    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_API_KEY}`;

    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    console.error("Reverse geocode error:", error.message);
    res.status(500).json({
      error: "Server error",
      details: error.message,
    });
  }
});

// -------------------------------------------
// 🔥 ROUTE 2: Forward Geocoding (address → lat,lng)
// -------------------------------------------
app.get("/geocode", async (req, res) => {
  try {
    const { address } = req.query;

    if (!address) {
      return res.status(400).json({ error: "Missing address" });
    }

    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
      address
    )}&key=${GOOGLE_API_KEY}`;

    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    console.error("Forward geocode error:", error.message);
    res.status(500).json({
      error: "Server error",
      details: error.message,
    });
  }
});

// -------------------------------------------
// START SERVER (Bind to 0.0.0.0)
// -------------------------------------------
app.listen(PORT, "0.0.0.0", (err) => {
  if (err) {
    console.error("❌ Failed to bind port:", err);
    return;
  }
  console.log(`✅ Server is actually listening on port ${PORT}`);
});
