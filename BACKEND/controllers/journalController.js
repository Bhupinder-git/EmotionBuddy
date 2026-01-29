const JournalEntry = require("../models/JournalEntry");
const { generateJournal } = require("../services/aiService");

/**
 * Create a new journal entry
 * @route POST /api/journal
 */
const createJournalEntry = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text required" });
    }

    console.log("Generating journal...");
    const journal = await generateJournal(text);
    console.log(journal);

    // Save to MongoDB
    const journalEntry = new JournalEntry({
      rawInput: text,
      journalEntry: journal,
    });
    await journalEntry.save();
    console.log("💾 Journal entry saved to database");

    res.json({
      success: true,
      journalEntry: journal,
      id: journalEntry._id,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      error: "Failed",
      message: error.message,
    });
  }
};

/**
 * Get all journal entries
 * @route GET /api/journals
 */
const getAllJournals = async (req, res) => {
  console.log("🔍 GET /api/journals endpoint hit!");
  try {
    console.log("📚 Fetching journals from database...");
    const journals = await JournalEntry.find().sort({ createdAt: -1 });
    console.log(`✅ Found ${journals.length} journals`);

    res.json({
      success: true,
      count: journals.length,
      journals,
    });
  } catch (error) {
    console.error("Error fetching journals:", error);
    res.status(500).json({
      error: "Failed",
      message: error.message,
    });
  }
};

/**
 * Get a specific journal entry by ID
 * @route GET /api/journal/:id
 */
const getJournalById = async (req, res) => {
  try {
    const journal = await JournalEntry.findById(req.params.id);

    if (!journal) {
      return res.status(404).json({
        error: "Journal entry not found",
      });
    }

    res.json({
      success: true,
      journal,
    });
  } catch (error) {
    console.error("Error fetching journal:", error);
    res.status(500).json({
      error: "Failed",
      message: error.message,
    });
  }
};

/**
 * Delete a journal entry by ID
 * @route DELETE /api/journal/:id
 */
const deleteJournalById = async (req, res) => {
  try {
    const journal = await JournalEntry.findByIdAndDelete(req.params.id);

    if (!journal) {
      return res.status(404).json({
        error: "Journal entry not found",
      });
    }

    console.log("🗑️ Journal entry deleted from database");
    res.json({
      success: true,
      message: "Journal entry deleted successfully",
      deletedEntry: journal,
    });
  } catch (error) {
    console.error("Error deleting journal:", error);
    res.status(500).json({
      error: "Failed",
      message: error.message,
    });
  }
};

module.exports = {
  createJournalEntry,
  getAllJournals,
  getJournalById,
  deleteJournalById,
};
