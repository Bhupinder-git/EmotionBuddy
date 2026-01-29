const express = require("express");
const router = express.Router();
const {
  createJournalEntry,
  getAllJournals,
  getJournalById,
  deleteJournalById,
} = require("../controllers/journalController");

// Create a new journal entry
router.post("/", createJournalEntry);

// Get all journal entries
router.get("/", getAllJournals);

// Get a specific journal entry by ID
router.get("/:id", getJournalById);

// Delete a journal entry by ID
router.delete("/:id", deleteJournalById);

module.exports = router;
