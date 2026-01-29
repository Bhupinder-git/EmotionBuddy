import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import {
  Calendar,
  BookOpen,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Save,
  Edit2,
  Trash2,
} from "lucide-react";
import { API_ENDPOINTS } from "../config/api";

export default function SmartJournaling() {
  const [rawInput, setRawInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [journals, setJournals] = useState({});
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [viewMode, setViewMode] = useState("write"); // "write" or "view"
  const [editingDate, setEditingDate] = useState(null);
  const [isLoadingJournals, setIsLoadingJournals] = useState(false);

  // Load journals from backend on mount
  useEffect(() => {
    const fetchJournals = async () => {
      setIsLoadingJournals(true);
      try {
        const token = localStorage.getItem("token");
        const headers = {
          "Content-Type": "application/json",
        };

        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }

        const response = await fetch(API_ENDPOINTS.JOURNALS, {
          method: "GET",
          headers: headers,
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch journals: ${response.status}`);
        }

        const data = await response.json();
        console.log("Fetched journals:", data);

        // Transform the data to match the existing format
        const journalsObject = {};

        // Handle both array and object responses
        let journalsArray = [];
        if (Array.isArray(data.journals)) {
          journalsArray = data.journals;
        } else if (data.journals && typeof data.journals === "object") {
          // Convert object with numeric keys to array
          journalsArray = Object.values(data.journals);
        } else if (Array.isArray(data)) {
          journalsArray = data;
        }

        journalsArray.forEach((journal, index) => {
          // Handle date more carefully
          let dateKey;
          if (journal.date) {
            dateKey = journal.date;
          } else if (journal.timestamp || journal.createdAt) {
            try {
              const timestamp = journal.timestamp || journal.createdAt;
              dateKey = new Date(timestamp).toISOString().split("T")[0];
            } catch (e) {
              console.warn(
                "Invalid timestamp:",
                journal.timestamp || journal.createdAt,
              );
              dateKey = new Date().toISOString().split("T")[0];
            }
          } else {
            dateKey = new Date().toISOString().split("T")[0];
          }

          // If there's already an entry for this date, append index to make it unique
          let uniqueKey = dateKey;
          if (journalsObject[uniqueKey]) {
            uniqueKey = `${dateKey}-${index}`;
          }

          journalsObject[uniqueKey] = {
            raw: journal.rawInput || journal.raw || journal.text || "",
            processed: journal.processed || journal.journalEntry || "",
            timestamp:
              journal.timestamp ||
              journal.createdAt ||
              new Date().toISOString(),
            mood: journal.mood || "neutral",
            apiResponse: journal,
            _id: journal._id || journal.id, // Store the database ID
          };
        });

        setJournals(journalsObject);
        window.journalData = journalsObject; // Keep in sync with memory
      } catch (error) {
        console.error("Error fetching journals:", error);
        toast.error("Failed to load journals. Using local data.");
        // Fallback to local storage
        const saved = window.journalData || {};
        setJournals(saved);
      } finally {
        setIsLoadingJournals(false);
      }
    };

    fetchJournals();
  }, []);

  // Save journals to memory
  const saveToMemory = (updatedJournals) => {
    window.journalData = updatedJournals;
    setJournals(updatedJournals);
  };

  // Process raw input into structured journal entry
  const processJournal = (text) => {
    const sentences = text
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    let structured = "";

    if (sentences.length === 0) return text;

    // Add greeting based on time
    const hour = new Date().getHours();
    const greeting =
      hour < 12 ? "Morning" : hour < 17 ? "Afternoon" : "Evening";

    structured += `Dear Journal,\n\n`;
    structured += `This ${greeting.toLowerCase()}, `;

    // Process sentences into coherent paragraphs
    sentences.forEach((sentence, index) => {
      if (index === 0) {
        structured += sentence.toLowerCase();
      } else {
        structured += `. ${sentence}`;
      }
    });

    structured += `.`;

    // Add reflection prompt
    structured += `\n\nReflection: This moment matters because it captures how I truly felt today.`;

    return structured;
  };

  const handleSaveJournal = async () => {
    if (!rawInput.trim()) return;

    setIsProcessing(true);

    try {
      // Get token from localStorage if it exists
      const token = localStorage.getItem("token");

      // Prepare headers
      const headers = {
        "Content-Type": "application/json",
      };

      // Add authorization header if token exists
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      console.log("Sending request to backend...");
      console.log("Request body:", { text: rawInput });

      // Make API request to backend
      const response = await fetch(API_ENDPOINTS.JOURNAL, {
        method: "POST",
        headers: headers,
        body: JSON.stringify({ text: rawInput }),
      });

      console.log("Response status:", response.status);
      console.log("Response ok:", response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Response error:", errorText);
        throw new Error(
          `Failed to process journal entry: ${response.status} ${errorText}`,
        );
      }

      const data = await response.json();
      console.log("Response data received:", data);

      const dateKey = editingDate || selectedDate;

      // Extract the processed entry from the response
      // Check for journalEntry field first (your API's field name)
      let processedEntry =
        data.journalEntry ||
        data.processedEntry ||
        data.processed ||
        data.entry ||
        data.text ||
        data.journal?.processed ||
        data.journal?.entry ||
        processJournal(rawInput);

      // Clean up extra newlines - replace multiple \n\n with single \n\n
      processedEntry = processedEntry.replace(/\n{3,}/g, "\n\n");

      console.log("Using processed entry:", processedEntry);

      const newJournals = {
        ...journals,
        [dateKey]: {
          raw: rawInput,
          processed: processedEntry,
          timestamp: new Date().toISOString(),
          mood: analyzeMood(rawInput),
          // Store the backend response for debugging
          apiResponse: data,
        },
      };

      saveToMemory(newJournals);
      setRawInput("");
      setIsProcessing(false);
      setEditingDate(null);
      setViewMode("view");

      toast.success("Journal entry saved successfully!");
    } catch (error) {
      console.error("Error saving journal:", error);
      console.error("Error details:", error.message);

      // Fallback to local processing if API fails
      const processedEntry = processJournal(rawInput);
      const dateKey = editingDate || selectedDate;

      const newJournals = {
        ...journals,
        [dateKey]: {
          raw: rawInput,
          processed: processedEntry,
          timestamp: new Date().toISOString(),
          mood: analyzeMood(rawInput),
        },
      };

      saveToMemory(newJournals);
      setRawInput("");
      setIsProcessing(false);
      setEditingDate(null);
      setViewMode("view");

      alert(
        `Could not connect to server: ${error.message}\nEntry saved locally using fallback processing.`,
      );
    }
  };

  const analyzeMood = (text) => {
    const lowerText = text.toLowerCase();
    const positiveWords = [
      "happy",
      "good",
      "great",
      "amazing",
      "wonderful",
      "excited",
      "love",
    ];
    const negativeWords = [
      "sad",
      "bad",
      "terrible",
      "angry",
      "upset",
      "stressed",
      "anxious",
    ];

    let positiveCount = 0;
    let negativeCount = 0;

    positiveWords.forEach((word) => {
      if (lowerText.includes(word)) positiveCount++;
    });

    negativeWords.forEach((word) => {
      if (lowerText.includes(word)) negativeCount++;
    });

    if (positiveCount > negativeCount) return "positive";
    if (negativeCount > positiveCount) return "negative";
    return "neutral";
  };

  const handleEditJournal = (date) => {
    setEditingDate(date);
    setRawInput(journals[date].raw);
    setViewMode("write");
    setSelectedDate(date);
  };

  const handleDeleteJournal = async (date) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this journal entry?",
    );
    if (confirmed) {
      try {
        // Get the journal entry to find its ID
        const journal = journals[date];
        const journalId = journal?._id || journal?.apiResponse?._id;

        if (journalId) {
          // Call the backend API to delete
          const token = localStorage.getItem("token");
          const headers = {
            "Content-Type": "application/json",
          };

          if (token) {
            headers["Authorization"] = `Bearer ${token}`;
          }

          const response = await fetch(
            `${API_ENDPOINTS.JOURNAL}/${journalId}`,
            {
              method: "DELETE",
              headers: headers,
            },
          );

          if (!response.ok) {
            throw new Error(`Failed to delete journal: ${response.status}`);
          }

          console.log("Journal deleted from backend successfully");
          toast.success("Journal entry deleted successfully.");
        } else {
          console.log("No journal ID found, deleting locally only");
          toast.success("Journal entry deleted locally.");
        }

        // Remove from local state
        const newJournals = { ...journals };
        delete newJournals[date];
        saveToMemory(newJournals);
      } catch (error) {
        console.error("Error deleting journal:", error);
        toast.error(
          "Failed to delete journal entry from server, but deleted locally.",
        );

        // Still delete locally even if backend fails
        const newJournals = { ...journals };
        delete newJournals[date];
        saveToMemory(newJournals);
      }
    }
  };

  const getMoodEmoji = (mood) => {
    switch (mood) {
      case "positive":
        return "😊";
      case "negative":
        return "😔";
      default:
        return "😐";
    }
  };

  const getMoodColor = (mood) => {
    switch (mood) {
      case "positive":
        return "bg-green-100 border-green-300";
      case "negative":
        return "bg-red-100 border-red-300";
      default:
        return "bg-gray-100 border-gray-300";
    }
  };

  const getRecentEntries = () => {
    return Object.keys(journals)
      .sort((a, b) => new Date(b) - new Date(a))
      .slice(0, 5);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 py-12 px-4 mt-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="w-12 h-12 stroke-white" />
            <h1 className="text-5xl font-black text-white">Smart Journaling</h1>
          </div>
          <p className="text-gray-300 text-lg">
            Transform your thoughts into meaningful journal entries
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setViewMode("write")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              viewMode === "write"
                ? "bg-white/20 text-white shadow-lg border-2 border-white/30 backdrop-blur-md"
                : "bg-white/10 text-gray-300 border-2 border-white/20 backdrop-blur-md hover:bg-white/15"
            }`}
          >
            <Edit2 className="w-5 h-5 inline mr-2" />
            Write Entry
          </button>
          <button
            onClick={() => setViewMode("view")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              viewMode === "view"
                ? "bg-white/20 text-white shadow-lg border-2 border-white/30 backdrop-blur-md"
                : "bg-white/10 text-gray-300 border-2 border-white/20 backdrop-blur-md hover:bg-white/15"
            }`}
          >
            <Calendar className="w-5 h-5 inline mr-2" />
            View Entries
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {viewMode === "write" ? (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-8 border-2 border-white/20">
                <div className="mb-6">
                  <label className="block text-sm font-bold text-white mb-2">
                    📝 What's on your mind?
                  </label>
                  <p className="text-sm text-gray-300 mb-4">
                    Write freely - fragmented thoughts, incomplete sentences,
                    just let it flow...
                  </p>
                  <textarea
                    value={rawInput}
                    onChange={(e) => setRawInput(e.target.value)}
                    placeholder="feeling tired... work was stressful... met sarah for coffee... made me smile..."
                    className="w-full h-64 p-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-lg focus:border-white/50 focus:outline-none resize-none text-white placeholder-gray-400"
                  />
                </div>

                <button
                  onClick={handleSaveJournal}
                  disabled={!rawInput.trim() || isProcessing}
                  className={`w-full py-4 rounded-lg font-bold text-white transition-all ${
                    isProcessing
                      ? "bg-white/20 cursor-not-allowed backdrop-blur-md"
                      : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:scale-105 border-2 border-white/30"
                  }`}
                >
                  {isProcessing ? (
                    <span className="flex items-center justify-center gap-2">
                      <Sparkles className="w-5 h-5 animate-spin" />
                      Generating...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Save className="w-5 h-5" />
                      {editingDate
                        ? "Update Journal Entry"
                        : "Create Journal Entry"}
                    </span>
                  )}
                </button>

                {editingDate && (
                  <button
                    onClick={() => {
                      setEditingDate(null);
                      setRawInput("");
                    }}
                    className="w-full mt-3 py-3 rounded-lg font-semibold text-white bg-white/10 backdrop-blur-md border-2 border-white/20 hover:bg-white/20 transition-all"
                  >
                    Cancel Editing
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {/* Date Selector */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-6 border-2 border-white/20">
                  <div className="flex items-center justify-between mb-4">
                    <button
                      onClick={() => {
                        const prev = new Date(selectedDate);
                        prev.setDate(prev.getDate() - 1);
                        setSelectedDate(prev.toISOString().split("T")[0]);
                      }}
                      className="p-2 rounded-lg hover:bg-white/20 text-white"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>

                    <div className="text-center">
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="text-xl font-bold text-white bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-lg px-4 py-2"
                      />
                    </div>

                    <button
                      onClick={() => {
                        const next = new Date(selectedDate);
                        next.setDate(next.getDate() + 1);
                        if (next <= new Date()) {
                          setSelectedDate(next.toISOString().split("T")[0]);
                        }
                      }}
                      className="p-2 rounded-lg hover:bg-white/20 text-white"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </div>
                </div>

                {/* Journal Entry Display */}
                {journals[selectedDate] ? (
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-8 border-2 border-white/30">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2">
                          {new Date(selectedDate).toLocaleDateString("en-US", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </h3>
                        <p className="text-sm text-gray-300">
                          Mood: {getMoodEmoji(journals[selectedDate].mood)}{" "}
                          {journals[selectedDate].mood}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditJournal(selectedDate)}
                          className="p-2 bg-indigo-500/30 hover:bg-indigo-500/50 backdrop-blur-sm rounded-lg border border-white/30"
                        >
                          <Edit2 className="w-5 h-5 text-white" />
                        </button>
                        <button
                          onClick={() => handleDeleteJournal(selectedDate)}
                          className="p-2 bg-red-500/30 hover:bg-red-500/50 backdrop-blur-sm rounded-lg border border-white/30"
                        >
                          <Trash2 className="w-5 h-5 text-white" />
                        </button>
                      </div>
                    </div>
                    <div className="prose max-w-none">
                      <p className="text-gray-200 whitespace-pre-wrap leading-relaxed text-lg">
                        {journals[selectedDate].processed}
                      </p>
                    </div>

                    {/* Debug info - show if apiResponse exists
                    {journals[selectedDate].apiResponse && (
                      <details className="mt-4 p-4 bg-black/30 rounded-lg border border-white/20">
                        <summary className="cursor-pointer text-sm text-gray-400 hover:text-white">
                          🔍 Debug: API Response Data
                        </summary>
                        <pre className="mt-2 text-xs text-gray-300 overflow-auto max-h-60">
                          {JSON.stringify(
                            journals[selectedDate].apiResponse,
                            null,
                            2
                          )}
                        </pre>
                      </details>
                    )} */}
                  </div>
                ) : (
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-12 border-2 border-dashed border-white/30 text-center">
                    <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-xl font-bold text-white mb-2">
                      No entry for this day
                    </h3>
                    <p className="text-gray-300 mb-6">
                      Start writing to create a journal entry
                    </p>
                    <button
                      onClick={() => {
                        setViewMode("write");
                        setEditingDate(null);
                        setRawInput("");
                      }}
                      className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg border-2 border-white/30"
                    >
                      Write Entry
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar - Recent Entries */}
          <div className="lg:col-span-1">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-6 border-2 border-white/20 sticky top-4">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-purple-400" />
                Recent Entries
              </h3>
              <div className="space-y-3">
                {isLoadingJournals ? (
                  <div className="text-center py-8">
                    <Sparkles className="w-8 h-8 mx-auto mb-2 text-purple-400 animate-spin" />
                    <p className="text-gray-300">Loading journals...</p>
                  </div>
                ) : getRecentEntries().length > 0 ? (
                  getRecentEntries().map((date) => (
                    <button
                      key={date}
                      onClick={() => {
                        setSelectedDate(date);
                        setViewMode("view");
                      }}
                      className={`w-full text-left p-4 rounded-lg border-2 transition-all hover:shadow-md backdrop-blur-sm ${
                        date === selectedDate && viewMode === "view"
                          ? "border-purple-400/50 bg-purple-500/20"
                          : "border-white/20 bg-white/5 hover:border-purple-300/50 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold text-white">
                            {new Date(date).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </p>
                          <p className="text-sm text-gray-300">
                            {getMoodEmoji(journals[date].mood)}{" "}
                            {journals[date].mood}
                          </p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                    </button>
                  ))
                ) : (
                  <p className="text-gray-300 text-center py-8">
                    No entries yet. Start journaling!
                  </p>
                )}
              </div>

              {/* Stats */}
              <div className="mt-6 pt-6 border-t-2 border-white/20">
                <h4 className="font-bold text-white mb-3">Your Journey</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-indigo-500/20 backdrop-blur-sm rounded-lg p-3 text-center border border-white/20">
                    <p className="text-2xl font-bold text-white">
                      {Object.keys(journals).length}
                    </p>
                    <p className="text-xs text-gray-300">Total Entries</p>
                  </div>
                  <div className="bg-green-500/20 backdrop-blur-sm rounded-lg p-3 text-center border border-white/20">
                    <p className="text-2xl font-bold text-white">
                      {
                        Object.values(journals).filter(
                          (j) => j.mood === "positive",
                        ).length
                      }
                    </p>
                    <p className="text-xs text-gray-300">Positive Days</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
