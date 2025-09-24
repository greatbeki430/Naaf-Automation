const express = require("express");
const router = express.Router();
const Navigation = require("../models/Navigation");

// Get all navigation items by type
router.get("/:type", async (req, res) => {
  try {
    const { type } = req.params;
    const navigationItems = await Navigation.find({
      type,
      isActive: true,
    }).sort({ order: 1 });

    res.json(navigationItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get navigation structure for frontend
router.get("/structure/:type", async (req, res) => {
  try {
    const { type } = req.params;
    const navigationItems = await Navigation.find({
      type,
      isActive: true,
    }).sort({ order: 1 });

    // Group by section for easier frontend consumption
    const structuredData = {};
    navigationItems.forEach(item => {
      if (!structuredData[item.section]) {
        structuredData[item.section] = [];
      }
      structuredData[item.section].push(item);
    });

    res.json(structuredData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Admin routes for managing navigation (protected)
router.post("/", async (req, res) => {
  try {
    const navigationItem = new Navigation(req.body);
    const savedItem = await navigationItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updatedItem = await Navigation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Navigation.findByIdAndDelete(req.params.id);
    res.json({ message: "Navigation item deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
