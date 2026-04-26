import express from "express";
import Banner from "../models/Banner.js";

const router = express.Router();

// Public route to get active banners
router.get("/", async (req, res) => {
  try {
    const { position } = req.query;

    const query = { isActive: true };
    if (position) query.position = position;

    const banners = await Banner.find(query).sort({ order: 1, createdAt: -1 });

    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get single banner by ID
router.get("/:id", async (req, res) => {
  try {
    const banner = await Banner.findById(req.params.id);

    if (!banner) {
      return res.status(404).json({ message: "Banner not found" });
    }

    res.json(banner);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;
