import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [emotionalData, setEmotionalData] = useState([
    { day: "Mon", happiness: 65, sadness: 35, anger: 20, contentment: 70 },
    { day: "Tue", happiness: 72, sadness: 28, anger: 15, contentment: 75 },
    { day: "Wed", happiness: 68, sadness: 32, anger: 25, contentment: 72 },
    { day: "Thu", happiness: 78, sadness: 22, anger: 10, contentment: 80 },
    { day: "Fri", happiness: 85, sadness: 15, anger: 8, contentment: 88 },
    { day: "Sat", happiness: 88, sadness: 12, anger: 5, contentment: 90 },
    { day: "Sun", happiness: 75, sadness: 25, anger: 15, contentment: 78 },
  ]);

  const [moodData, setMoodData] = useState([
    { time: "6 AM", energetic: 40, calm: 60, anxious: 20, focused: 35 },
    { time: "9 AM", energetic: 70, calm: 55, anxious: 15, focused: 75 },
    { time: "12 PM", energetic: 65, calm: 50, anxious: 25, focused: 70 },
    { time: "3 PM", energetic: 50, calm: 45, anxious: 40, focused: 55 },
    { time: "6 PM", energetic: 75, calm: 65, anxious: 20, focused: 60 },
    { time: "9 PM", energetic: 45, calm: 80, anxious: 15, focused: 35 },
  ]);

  const [stressData, setStressData] = useState([
    { week: "Week 1", stressLevel: 62, sleepHours: 6.5, exerciseMin: 30 },
    { week: "Week 2", stressLevel: 58, sleepHours: 7, exerciseMin: 45 },
    { week: "Week 3", stressLevel: 70, sleepHours: 5.5, exerciseMin: 20 },
    { week: "Week 4", stressLevel: 45, sleepHours: 8, exerciseMin: 60 },
    { week: "Week 5", stressLevel: 52, sleepHours: 7.5, exerciseMin: 50 },
  ]);

  const [isLoading, setIsLoading] = useState(true);

  // Fetch analytics data from backend
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      try {
        const token = localStorage.getItem("token");
        const headers = {
          "Content-Type": "application/json",
        };

        if (token) {
          headers["Authorization"] = `Bearer ${token}`;
        }

        // Add timeout to prevent infinite loading
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

        const response = await fetch(API_ENDPOINTS.ANALYZE, {
          method: "GET",
          headers: headers,
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`Failed to fetch analytics: ${response.status}`);
        }

        const data = await response.json();
        console.log("Fetched analytics data:", data);

        // Update state with fetched data if available
        if (data.emotionalData && Array.isArray(data.emotionalData)) {
          setEmotionalData(data.emotionalData);
        }

        if (data.moodData && Array.isArray(data.moodData)) {
          setMoodData(data.moodData);
        }

        if (data.stressData && Array.isArray(data.stressData)) {
          setStressData(data.stressData);
        }
      } catch (error) {
        if (error.name === "AbortError") {
          console.error("API request timed out after 5 seconds");
        } else {
          console.error("Error fetching analytics data:", error);
        }
        console.log("Using default data");
        // Continue with default data if fetch fails
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalyticsData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 mt-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">
            Wellness Dashboard
          </h1>
          <p className="text-slate-400">
            Track your emotional, mood, and stress patterns
          </p>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-slate-400">Loading analytics data...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Emotional Chart */}
              <div className="bg-slate-800 rounded-lg shadow-xl p-6 border border-slate-700 hover:border-slate-600 transition">
                <div className="mb-4">
                  <h2 className="text-xl font-semibold text-white">
                    Emotional Patterns
                  </h2>
                  <p className="text-slate-400 text-sm">
                    Weekly emotional states
                  </p>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={emotionalData}>
                    <defs>
                      <linearGradient
                        id="colorHappiness"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#fbbf24"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="#fbbf24"
                          stopOpacity={0}
                        />
                      </linearGradient>
                      <linearGradient
                        id="colorContentment"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#34d399"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="#34d399"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                    <XAxis dataKey="day" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "1px solid #475569",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="happiness"
                      stackId="1"
                      stroke="#fbbf24"
                      fillOpacity={1}
                      fill="url(#colorHappiness)"
                    />
                    <Area
                      type="monotone"
                      dataKey="contentment"
                      stackId="2"
                      stroke="#34d399"
                      fillOpacity={1}
                      fill="url(#colorContentment)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Mood Chart */}
              <div className="bg-slate-800 rounded-lg shadow-xl p-6 border border-slate-700 hover:border-slate-600 transition">
                <div className="mb-4">
                  <h2 className="text-xl font-semibold text-white">
                    Mood Throughout Day
                  </h2>
                  <p className="text-slate-400 text-sm">
                    Hourly mood fluctuations
                  </p>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={moodData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                    <XAxis dataKey="time" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "1px solid #475569",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="energetic"
                      stroke="#ef4444"
                      strokeWidth={2}
                      dot={{ fill: "#ef4444", r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="calm"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={{ fill: "#3b82f6", r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="focused"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      dot={{ fill: "#8b5cf6", r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Stress Chart */}
              <div className="bg-slate-800 rounded-lg shadow-xl p-6 border border-slate-700 hover:border-slate-600 transition lg:col-span-2">
                <div className="mb-4">
                  <h2 className="text-xl font-semibold text-white">
                    Stress & Recovery Metrics
                  </h2>
                  <p className="text-slate-400 text-sm">
                    Stress level vs sleep and exercise
                  </p>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={stressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                    <XAxis dataKey="week" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1e293b",
                        border: "1px solid #475569",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                    />
                    <Legend />
                    <Bar
                      dataKey="stressLevel"
                      fill="#f87171"
                      radius={[8, 8, 0, 0]}
                    />
                    <Bar
                      dataKey="sleepHours"
                      fill="#60a5fa"
                      radius={[8, 8, 0, 0]}
                    />
                    <Bar
                      dataKey="exerciseMin"
                      fill="#34d399"
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Stats Footer */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 text-center">
                <p className="text-slate-400 text-sm mb-1">Avg Stress</p>
                <p className="text-2xl font-bold text-red-400">57.4</p>
              </div>
              <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 text-center">
                <p className="text-slate-400 text-sm mb-1">Avg Sleep</p>
                <p className="text-2xl font-bold text-blue-400">6.9h</p>
              </div>
              <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 text-center">
                <p className="text-slate-400 text-sm mb-1">Avg Exercise</p>
                <p className="text-2xl font-bold text-emerald-400">41m</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
