const mongoose = require("mongoose");

const journalEntrySchema = new mongoose.Schema({
  rawInput: {
    type: String,
    required: true,
  },
  journalEntry: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("JournalEntry", journalEntrySchema);
