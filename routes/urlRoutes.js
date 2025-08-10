import express from "express";
import shortid from "shortid";
import Url from "../models/Url.js";

const router = express.Router();

// POST /api/shorten - Create short URL
router.post("/shorten", async (req, res) => {
  const { longUrl } = req.body;
  if (!longUrl) return res.status(400).json({ error: "URL is required" });

  try {
    let shortCode = shortid.generate();
    const newUrl = await Url.create({ longUrl, shortCode });
    res.json({ shortUrl: `${process.env.BASE_URL}/${shortCode}` });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /:shortcode - Redirect
router.get("/:shortCode", async (req, res) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.shortCode });
    if (!url) return res.status(404).json({ error: "Not found" });

    url.clicks += 1;
    await url.save();
    res.redirect(url.longUrl);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/admin - List all URLs
router.get("/admin/list", async (req, res) => {
  const urls = await Url.find().sort({ createdAt: -1 });
  res.json(urls);
});

export default router;
