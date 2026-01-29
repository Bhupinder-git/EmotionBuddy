const {
  detectEmotions,
  calculateBurnoutScore,
} = require("../services/aiService");

/**
 * Detect emotions from text
 * @route POST /api/emotions
 */
const detectEmotionsFromText = async (req, res) => {
  try {
    console.log("Request body:", req.body);

    if (!req.body) {
      return res.status(400).json({
        error: "No body provided. Make sure Content-Type is application/json",
      });
    }

    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text required" });
    }

    const emotions = await detectEmotions(text);
    res.json({ success: true, emotions });
  } catch (error) {
    console.error("Emotions error:", error);
    res.status(500).json({
      error: "Failed",
      message: error.message,
    });
  }
};

/**
 * Calculate burnout score from emotions
 * @route POST /api/burnout
 */
const getBurnoutScore = (req, res) => {
  try {
    console.log("Request body:", req.body);

    if (!req.body) {
      return res.status(400).json({
        error: "No body provided. Make sure Content-Type is application/json",
      });
    }

    const { emotions } = req.body;

    if (!emotions) {
      return res.status(400).json({ error: "Emotions required" });
    }

    const burnoutScore = calculateBurnoutScore(emotions);
    res.json({ success: true, burnoutScore });
  } catch (error) {
    console.error("Burnout error:", error);
    res.status(500).json({
      error: "Failed",
      message: error.message,
    });
  }
};

module.exports = {
  detectEmotionsFromText,
  getBurnoutScore,
};
