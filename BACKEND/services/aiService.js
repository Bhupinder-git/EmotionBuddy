const Groq = require("groq-sdk");
require("dotenv").config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

/**
 * Generate a journal entry from raw input
 * @param {string} rawInput - Raw text input from user
 * @returns {Promise<string>} - Formatted journal entry
 */
async function generateJournal(rawInput) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `You are a concise journaling assistant. Convert scrambled words into ONE brief paragraph.

STRICT RULES:
- Write ONLY 4-5 sentences in ONE single paragraph
- NO paragraph breaks - everything flows together
- Maximum 80 words total
- First person, casual diary tone
- Simple, honest language

Example: "Today was really tough at work. The meetings were back-to-back and the deadlines felt impossible. I'm exhausted and overwhelmed by it all. Hoping tomorrow is calmer and I can catch my breath."

DO NOT write more than 5 sentences. DO NOT add extra paragraphs or line breaks.`,
      },
      {
        role: "user",
        content: rawInput,
      },
    ],
    temperature: 0.5,
    max_tokens: 100,
  });

  // Ensure single paragraph by removing all line breaks
  const content = completion.choices[0].message.content;
  return content.replace(/\n+/g, " ").trim();
}

/**
 * Detect emotions from text using AI
 * @param {string} rawInput - Text to analyze
 * @returns {Promise<Array>} - Array of detected emotions with intensity
 */
async function detectEmotions(rawInput) {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `Perform sentiment analysis using natural language processing and text analysis techniques. Return ONLY a JSON array structured as follows:
[
  {
    "name": "emotion_name",
    "intensity": 1-10,
    "confidence": 0.0-1.0,
    "evidence": "brief quote or phrase from input that supports this emotion"
  },
  ...
]
Limit to top 3 emotions. Valid emotions: stressed, anxious, happy, sad, overwhelmed, calm, frustrated, excited, tired, confident.

Your goal is to systematically identify, extract, and quantify affective states and subjective information from the input. Use linguistic cues, tone, and context to justify each emotion. This analysis supports applications like journaling, product reviews, and public opinion monitoring.`,
      },
      {
        role: "user",
        content: rawInput,
      },
    ],
    temperature: 0.3,
    max_tokens: 2500,
  });

  const response = completion.choices[0].message.content;
  return JSON.parse(response);
}

/**
 * Calculate burnout score based on emotions
 * @param {Array} emotions - Array of emotion objects with name and intensity
 * @returns {number} - Burnout score (0-100)
 */
function calculateBurnoutScore(emotions) {
  const negativeEmotions = [
    "stressed",
    "anxious",
    "overwhelmed",
    "frustrated",
    "tired",
  ];
  let score = 0;

  emotions.forEach((emotion) => {
    if (negativeEmotions.includes(emotion.name.toLowerCase())) {
      score += emotion.intensity * 2;
    }
  });

  return Math.min(score * 1.5, 100);
}

module.exports = { generateJournal, detectEmotions, calculateBurnoutScore };
