const express = require("express");
const router = express.Router();

const getSystemMetrics = require("../services/monitor");

router.get("/", async (req, res) => {
  try {
    const metrics = await getSystemMetrics();
    res.json(metrics);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Unable to fetch metrics",
    });
  }
});

module.exports = router;