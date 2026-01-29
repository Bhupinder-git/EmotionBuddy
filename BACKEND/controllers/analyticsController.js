const JournalEntry = require("../models/JournalEntry");
const { detectEmotions } = require("../services/aiService");

/**
 * Get analytics from all saved journals
 * @route GET /api/analyze
 */
const getAnalytics = async (req, res) => {
  try {
    // Fetch all journal entries from the database
    const journals = await JournalEntry.find().sort({ createdAt: 1 });

    if (journals.length === 0) {
      return res.json({
        success: true,
        message: "No journal entries found",
        emotionalData: [],
        moodData: [],
        stressData: [],
      });
    }

    // Process journals to generate analytics
    const emotionalData = [];
    const moodData = [];
    const stressData = [];

    // Group journals by day of week for emotional data
    const dayMap = {
      0: "Sun",
      1: "Mon",
      2: "Tue",
      3: "Wed",
      4: "Thu",
      5: "Fri",
      6: "Sat",
    };

    const emotionsByDay = {
      Mon: [],
      Tue: [],
      Wed: [],
      Thu: [],
      Fri: [],
      Sat: [],
      Sun: [],
    };

    // Group by time of day for mood data
    const moodByTime = {
      "6 AM": [],
      "9 AM": [],
      "12 PM": [],
      "3 PM": [],
      "6 PM": [],
      "9 PM": [],
    };

    // Process each journal entry
    for (const journal of journals) {
      const date = new Date(journal.createdAt);
      const dayName = dayMap[date.getDay()];
      const hour = date.getHours();

      // Analyze emotions from the journal entry
      let emotions;
      try {
        emotions = await detectEmotions(journal.journalEntry);
      } catch (error) {
        console.log("Error detecting emotions for entry:", error);
        continue;
      }

      // Map emotions to our categories
      const emotionScores = {
        happiness: 0,
        sadness: 0,
        anger: 0,
        contentment: 0,
        energetic: 0,
        calm: 0,
        anxious: 0,
        focused: 0,
      };

      emotions.forEach((emotion) => {
        const name = emotion.name.toLowerCase();
        const intensity = emotion.intensity * 10; // Convert to percentage

        if (["happy", "excited", "confident"].includes(name)) {
          emotionScores.happiness += intensity;
          emotionScores.energetic += intensity * 0.8;
        }
        if (["sad", "tired"].includes(name)) {
          emotionScores.sadness += intensity;
        }
        if (["frustrated", "angry"].includes(name)) {
          emotionScores.anger += intensity;
          emotionScores.anxious += intensity * 0.6;
        }
        if (["calm", "content"].includes(name)) {
          emotionScores.contentment += intensity;
          emotionScores.calm += intensity;
        }
        if (["stressed", "anxious", "overwhelmed"].includes(name)) {
          emotionScores.anxious += intensity;
        }
      });

      // Add to day grouping
      emotionsByDay[dayName].push(emotionScores);

      // Determine time bracket
      let timeBracket;
      if (hour >= 5 && hour < 8) timeBracket = "6 AM";
      else if (hour >= 8 && hour < 11) timeBracket = "9 AM";
      else if (hour >= 11 && hour < 14) timeBracket = "12 PM";
      else if (hour >= 14 && hour < 17) timeBracket = "3 PM";
      else if (hour >= 17 && hour < 20) timeBracket = "6 PM";
      else timeBracket = "9 PM";

      if (moodByTime[timeBracket]) {
        moodByTime[timeBracket].push(emotionScores);
      }
    }

    // Calculate averages for emotional data
    Object.keys(emotionsByDay).forEach((day) => {
      const entries = emotionsByDay[day];
      if (entries.length > 0) {
        const avg = {
          day,
          happiness:
            Math.round(
              entries.reduce((sum, e) => sum + e.happiness, 0) / entries.length,
            ) || 50,
          sadness:
            Math.round(
              entries.reduce((sum, e) => sum + e.sadness, 0) / entries.length,
            ) || 30,
          anger:
            Math.round(
              entries.reduce((sum, e) => sum + e.anger, 0) / entries.length,
            ) || 15,
          contentment:
            Math.round(
              entries.reduce((sum, e) => sum + e.contentment, 0) /
                entries.length,
            ) || 55,
        };
        emotionalData.push(avg);
      } else {
        // Default values for days with no entries
        emotionalData.push({
          day,
          happiness: 60,
          sadness: 30,
          anger: 15,
          contentment: 65,
        });
      }
    });

    // Calculate averages for mood data
    Object.keys(moodByTime).forEach((time) => {
      const entries = moodByTime[time];
      if (entries.length > 0) {
        const avg = {
          time,
          energetic:
            Math.round(
              entries.reduce((sum, e) => sum + e.energetic, 0) / entries.length,
            ) || 50,
          calm:
            Math.round(
              entries.reduce((sum, e) => sum + e.calm, 0) / entries.length,
            ) || 60,
          anxious:
            Math.round(
              entries.reduce((sum, e) => sum + e.anxious, 0) / entries.length,
            ) || 20,
          focused:
            Math.round(
              entries.reduce((sum, e) => sum + e.focused, 0) / entries.length,
            ) || 55,
        };
        moodData.push(avg);
      } else {
        // Default values
        moodData.push({
          time,
          energetic: 55,
          calm: 60,
          anxious: 25,
          focused: 50,
        });
      }
    });

    // Generate stress data from last 5 weeks
    const weeksAgo = 5;
    for (let i = weeksAgo - 1; i >= 0; i--) {
      const weekStart = new Date();
      weekStart.setDate(weekStart.getDate() - i * 7);
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 7);

      const weekJournals = journals.filter((j) => {
        const jDate = new Date(j.createdAt);
        return jDate >= weekStart && jDate < weekEnd;
      });

      let totalStress = 0;
      let count = 0;

      for (const journal of weekJournals) {
        try {
          const emotions = await detectEmotions(journal.journalEntry);
          const stressEmotions = emotions.filter((e) =>
            [
              "stressed",
              "anxious",
              "overwhelmed",
              "frustrated",
              "tired",
            ].includes(e.name.toLowerCase()),
          );
          const stress =
            stressEmotions.reduce((sum, e) => sum + e.intensity, 0) * 10;
          totalStress += stress;
          count++;
        } catch (error) {
          console.log("Error calculating stress:", error);
        }
      }

      const avgStress = count > 0 ? Math.round(totalStress / count) : 50;

      stressData.push({
        week: `Week ${weeksAgo - i}`,
        stressLevel: avgStress,
        sleepHours: Math.max(5, 8 - avgStress / 20), // Inverse relationship
        exerciseMin: Math.max(20, 60 - avgStress / 2), // Inverse relationship
      });
    }

    res.json({
      success: true,
      totalJournals: journals.length,
      emotionalData,
      moodData,
      stressData,
    });
  } catch (error) {
    console.error("Analyze error:", error);
    res.status(500).json({
      error: "Failed",
      message: error.message,
    });
  }
};

module.exports = {
  getAnalytics,
};
