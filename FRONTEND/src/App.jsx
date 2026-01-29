import "./index.css";
import Navbar from "./components/Navbar";
import { Routes, Route, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import Lenis from "lenis";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import SmartJournaling from "./pages/SmartJournaling";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  // State to track the user login
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Initialize Lenis smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Cleanup
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-neutral-900 text-white flex flex-col overflow-x-hidden">
      {/* Navigation Bar */}
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      {/* Routes */}
      <Routes>
        {/* Home Route */}
        <Route path="/" element={<Home />} />

        {/* Login Route */}
        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        {/* SignUp Route */}
        <Route
          path="/signup"
          element={<SignUp setIsLoggedIn={setIsLoggedIn} />}
        />

        {/* Dashboard Route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Smart Journaling Route */}
        <Route path="/smart-journaling" element={<SmartJournaling />} />
      </Routes>
    </div>
  );
}

export default App;
