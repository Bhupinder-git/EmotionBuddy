const express = require("express");
const router = express.Router();
const {
  detectEmotionsFromText,
  getBurnoutScore,
} = require("../controllers/emotionController");

// Detect emotions from text
router.post("/", detectEmotionsFromText);

// Calculate burnout score
router.post("/burnout", getBurnoutScore);

module.exports = router;
