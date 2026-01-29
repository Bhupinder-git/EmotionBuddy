import React, { useState, useEffect } from "react";
import HeroBackground from "../assets/HeroBackground.jpeg";

export default function HeroSection() {
  const [typewriterText, setTypewriterText] = useState("");
  const fullText = "Your Partner in Mental Wellness";
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const [showContactPopup, setShowContactPopup] = useState(false);

  const handleGetStarted = () => {
    const featuresSection = document.getElementById("features-section");
    if (featuresSection) {
      featuresSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleContactUs = () => {
    setShowContactPopup(true);
  };

  const closeContactPopup = () => {
    setShowContactPopup(false);
  };

  // Typewriter effect
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypewriterText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsTypingComplete(true);
        clearInterval(typingInterval);

        // Hide cursor after a brief delay when typing is complete
        setTimeout(() => {
          setShowCursor(false);
        }, 1000); // Wait 1 second after typing completes, then hide cursor
      }
    }, 100); // Adjust speed by changing this value (lower = faster)

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <div className="relative h-screen min-h-[500px] w-full overflow-hidden bg-gradient-to-r from-gray-950 via-gray-800 to-transparent mt-5">
      {/* Two Column Layout */}
      <div className="relative z-10 flex items-center h-full w-11/12 max-w-[1160px] mx-auto">
        {/* Left Column - Text Content (White Box Area) */}
        <div className="w-1/2 h-full flex items-center">
          <div className="max-w-2xl space-y-6">
            {/* Logo/Brand Name */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white tracking-tight leading-tight">
                Emotion Buddy
              </h1>
            </div>

            {/* Tagline with Typewriter Animation */}
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-200 tracking-wide uppercase min-h-[2rem] sm:min-h-[2.5rem] md:min-h-[3rem] lg:min-h-[3.5rem]">
              {typewriterText}
              {showCursor && (
                <span className="inline-block w-0.5 h-4 sm:h-5 md:h-6 lg:h-8 xl:h-10 bg-gray-200 ml-1 animate-pulse">
                  |
                </span>
              )}
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-xl">
              Emotion Buddy helps you turn raw thoughts into clear, calming
              journal entries while tracking your mood and burnout. It’s
              private, intuitive, and built to support your mental wellness—one
              entry at a time.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 sm:gap-4 pt-4">
              <button
                onClick={handleGetStarted}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-4 sm:px-6 md:px-8 py-2 sm:py-3 text-sm sm:text-base rounded-lg border-2 border-white/30 transition-all duration-300 hover:border-white/50"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Background Image (Red Box Area) */}
        <div className="w-1/2 h-full relative flex items-center justify-center">
          <div
            className="bg-cover bg-center bg-no-repeat w-[500px] h-[500px] rounded-xl shadow-md shadow-blue-300"
            style={{
              backgroundImage: `url(${HeroBackground})`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
