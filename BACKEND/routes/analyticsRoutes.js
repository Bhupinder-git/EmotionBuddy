const express = require("express");
const router = express.Router();
const { getAnalytics } = require("../controllers/analyticsController");

// Get analytics from all saved journals
router.get("/", getAnalytics);

module.exports = router;
