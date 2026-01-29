import React from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, TrendingUp, Mic } from "lucide-react";

export default function FeatureSection() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <BookOpen className="w-8 h-8 stroke-white" />,
      title: "Smart Journaling",
      description:
        "Turn raw thoughts into clear, calming entries with intelligent insights.",
      color: "bg-indigo-500/30",
      clickable: true,
      onClick: () => navigate("/smart-journaling"),
    },
    {
      icon: <TrendingUp className="w-8 h-8 stroke-white" />,
      title: "Mood & Burnout Tracker",
      description:
        "Detect emotional patterns over time and understand your mental health journey.",
      color: "bg-purple-500/30",
      clickable: true,
      onClick: () => navigate("/dashboard"),
    },
    {
      icon: <Mic className="w-8 h-8 stroke-white" />,
      title: "AI Voice Assistant",
      description:
        "Talk, reflect, and get support hands-free with your personal wellness companion.",
      color: "bg-pink-500/30",
      clickable: false,
      comingSoon: true,
    },
  ];

  const handleFeatureClick = (feature) => {
    if (feature.clickable && feature.onClick) {
      feature.onClick();
    }
  };

  return (
    <div
      id="features-section"
      className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 py-20 px-8 max-h-content"
    >
      <div className="flex flex-col justify-between max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <h2 className="text-5xl font-black text-white">KEY FEATURES</h2>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-2xl p-6 hover:shadow-xl hover:scale-[1.05] hover:bg-white/15 transition-all duration-400 relative ${
                feature.clickable
                  ? "cursor-pointer hover:border-white/40"
                  : "opacity-90"
              }`}
              onClick={() => handleFeatureClick(feature)}
            >
              {feature.comingSoon && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  Coming Soon
                </div>
              )}

              <div className="flex flex-col items-start gap-4">
                <div
                  className={`${feature.color} backdrop-blur-sm p-3 rounded-lg border-2 border-white/30 flex-shrink-0`}
                >
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {feature.title}
                    {feature.clickable && (
                      <span className="ml-2 text-indigo-300">→</span>
                    )}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                  {feature.clickable && (
                    <p className="text-indigo-300 font-semibold text-sm mt-2">
                      Click to explore →
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
